"""Regression tests for public root, status persistence, and contact submission APIs."""

import os
import sys
import uuid
from datetime import datetime

import pytest
import requests
from dotenv import dotenv_values
from pydantic import ValidationError
from pymongo import MongoClient

sys.path.insert(0, "/app/backend")
from server import ContactSubmission, build_contact_email_html  # noqa: E402

frontend_env = dotenv_values("/app/frontend/.env")
backend_env = dotenv_values("/app/backend/.env")
base_url = os.environ.get("REACT_APP_BACKEND_URL") or frontend_env.get("REACT_APP_BACKEND_URL")
if not base_url:
    raise RuntimeError("REACT_APP_BACKEND_URL is missing")
BASE_URL = base_url.rstrip("/")


@pytest.fixture(scope="session")
def api_client():
    session = requests.Session()
    session.headers.update({"Content-Type": "application/json"})
    yield session
    session.close()


@pytest.fixture(scope="session")
def mongo_db():
    mongo_url = os.environ.get("MONGO_URL") or backend_env.get("MONGO_URL")
    db_name = os.environ.get("DB_NAME") or backend_env.get("DB_NAME")
    if not mongo_url or not db_name:
        pytest.fail("MONGO_URL or DB_NAME is missing")
    client = MongoClient(mongo_url, serverSelectionTimeoutMS=5000)
    client.admin.command("ping")
    yield client[db_name]
    client.close()


class TestRootAndStatus:
    """Root response and status create-to-read persistence."""

    def test_api_root(self, api_client):
        response = api_client.get(f"{BASE_URL}/api/", timeout=15)
        assert response.status_code == 200
        assert response.json() == {"message": "Hello World"}

    def test_create_status_and_verify_persistence(self, api_client, mongo_db):
        client_name = f"TEST_QA_{uuid.uuid4().hex[:10]}"
        created_id = None
        try:
            response = api_client.post(
                f"{BASE_URL}/api/status", json={"client_name": client_name}, timeout=20
            )
            assert response.status_code == 200
            created = response.json()
            created_id = created["id"]
            assert isinstance(created_id, str) and created_id
            assert created["client_name"] == client_name
            datetime.fromisoformat(created["timestamp"].replace("Z", "+00:00"))

            get_response = api_client.get(f"{BASE_URL}/api/status", timeout=20)
            assert get_response.status_code == 200
            items = get_response.json()
            assert isinstance(items, list)
            persisted = next((item for item in items if item.get("id") == created_id), None)
            assert persisted is not None
            assert persisted["client_name"] == client_name
        finally:
            if created_id:
                mongo_db.status_checks.delete_one({"id": created_id})


class TestContact:
    """Contact validation, success response, and MongoDB persistence."""

    def test_submit_valid_contact_and_verify_persistence(self, api_client, mongo_db):
        marker = uuid.uuid4().hex[:12]
        payload = {
            "nom": f"TEST_QA_{marker}",
            "etablissement": "TEST_Clinique QA",
            "telephone": "+212600000001",
            "message": "TEST_Message de validation automatisée",
            "pack": "Sécurité Managée",
        }
        try:
            response = api_client.post(f"{BASE_URL}/api/contact", json=payload, timeout=45)
            assert response.status_code == 200, response.text
            data = response.json()
            assert data == {
                "status": "success",
                "message": "Votre demande a bien été envoyée. Nous vous recontactons rapidement.",
            }

            persisted = mongo_db.contact_submissions.find_one(
                {"nom": payload["nom"]}, {"_id": 0}
            )
            assert persisted is not None
            for field, expected in payload.items():
                assert persisted[field] == expected
            assert isinstance(persisted["id"], str) and persisted["id"]
            datetime.fromisoformat(persisted["created_at"].replace("Z", "+00:00"))
        finally:
            mongo_db.contact_submissions.delete_many({"nom": payload["nom"]})

    @pytest.mark.parametrize(
        "payload,invalid_field",
        [
            (
                {"nom": "", "etablissement": "TEST", "telephone": "+212600000002", "message": "", "pack": ""},
                "nom",
            ),
            (
                {"nom": "TEST_QA_EmptyPhone", "etablissement": "TEST", "telephone": "", "message": "", "pack": ""},
                "telephone",
            ),
        ],
    )
    def test_empty_required_field_returns_422(self, api_client, mongo_db, payload, invalid_field):
        before = mongo_db.contact_submissions.count_documents({"nom": payload["nom"]})
        response = api_client.post(f"{BASE_URL}/api/contact", json=payload, timeout=20)
        assert response.status_code == 422
        data = response.json()
        assert isinstance(data.get("detail"), list)
        assert any(
            invalid_field in error.get("loc", []) and error.get("type") == "string_too_short"
            for error in data["detail"]
        )
        after = mongo_db.contact_submissions.count_documents({"nom": payload["nom"]})
        assert after == before

    def test_whitespace_only_required_fields_are_rejected(self):
        """Required contact values should contain non-whitespace characters."""
        with pytest.raises(ValidationError):
            ContactSubmission(nom="   ", telephone="\t", etablissement="", message="", pack="")

    def test_untrusted_contact_values_are_html_escaped(self):
        """Outbound email HTML should not embed executable user-provided markup."""
        malicious = '<img src=x onerror="alert(1)">'
        submission = ContactSubmission(
            nom=malicious,
            telephone="+212600000099",
            etablissement=malicious,
            message=malicious,
            pack=malicious,
        )
        html = build_contact_email_html(submission)
        assert malicious not in html
        assert "&lt;img" in html
