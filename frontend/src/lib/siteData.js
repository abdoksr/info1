import logoImg from "../assets/infonexus-logo.png";

export const PHONE_DISPLAY = "+212 705 034 031";
export const PHONE_TEL = "+212705034031";
export const WHATSAPP_URL = "https://wa.me/212705034031";
export const EMAIL_DISPLAY = "contact@infonexus.ma";
export const LOGO_URL = logoImg;

export const NAV_ITEMS = ["expertises", "specialites", "preparer", "entreprise", "contact"]
  .map(key => ({ key, href: "#" + key }));
