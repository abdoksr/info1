import { useRef, useState } from "react";
import { ArrowRight, Download, FolderOpen, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const copy = {
  fr: {
    explore: "Tester le classement",
    close: "Fermer l’exemple",
    example: "Dossier fictif 042",
    title: "Où ranger ce document ?",
    hint: "Choisissez une pièce du plan de traitement pour voir son nom et son emplacement.",
    types: ["Radio", "Photo", "Devis"],
    folders: ["Imagerie", "Photos", "Devis"],
    labels: ["Document", "Fichier d’origine", "Dossier proposé", "Nouveau nom"],
    plan: "Plan de traitement",
    rule: "Le nom reprend le numéro du dossier, la date et le type de document. Pour un devis, ajoutez la version.",
    download: "Télécharger les 3 exemples (CSV)",
    clinic: "En clinique · Exemple fictif",
    journey: "Qui prend le relais quand un compte rendu arrive ?",
    contact: "Parler de ma clinique",
    steps: [
      ["Réception", "Le secrétariat enregistre l’arrivée du compte rendu et repère le service destinataire."],
      ["Envoi", "Le secrétariat transmet le document au service concerné par le canal prévu par la clinique."],
      ["Suivi", "Le service confirme la réception. Le secrétariat peut alors clôturer la demande ou relancer si la confirmation manque."],
    ],
    other: "Vous exercez une autre spécialité ?",
  },
  ar: {
    explore: "جرّبوا تصنيف الملفات",
    close: "إغلاق المثال",
    example: "ملف افتراضي 042",
    title: "أين نحفظ هذه الوثيقة؟",
    hint: "اختاروا وثيقة من خطة العلاج لمعرفة اسم الملف ومكان حفظه.",
    types: ["أشعة", "صورة", "عرض سعر"],
    folders: ["صور الأشعة", "الصور", "عروض الأسعار"],
    labels: ["الوثيقة", "اسم الملف الأصلي", "المجلد المقترح", "الاسم الجديد"],
    plan: "خطة العلاج",
    rule: "يتضمن الاسم رقم الملف والتاريخ ونوع الوثيقة. أضيفوا رقم النسخة عند حفظ عرض السعر.",
    download: "تنزيل الأمثلة الثلاثة (CSV)",
    clinic: "في المصحة · مثال افتراضي",
    journey: "من يتولّى متابعة التقرير عند وصوله إلى المصحة؟",
    contact: "مناقشة احتياجات مصحّتي",
    steps: [
      ["الاستلام", "تسجّل السكرتارية وصول التقرير وتحدّد القسم المعني به."],
      ["الإرسال", "توجّه السكرتارية التقرير إلى القسم المعني عبر القناة المعتمدة في المصحة."],
      ["المتابعة", "يؤكد القسم استلام التقرير فتُغلق السكرتارية الطلب. وإذا لم يصل التأكيد، تتواصل مع القسم مجدداً."],
    ],
    other: "هل تزاولون تخصصاً آخر؟",
  },
};

const files = [
  ["scan_017.pdf", "D042_2026-03-05_RX.pdf"],
  ["IMG_3851.jpg", "D042_2026-03-06_PHOTO.jpg"],
  ["devis_final_2.pdf", "D042_2026-03-07_DEVIS_v02.pdf"],
];

// The preview and spreadsheet share the same fixed fictional records.
function dentalRows(c) {
  return files.map(([before, after], i) => [
    c.types[i], before, [c.example, c.plan, c.folders[i]].join(" / "), after,
  ]);
}

function csvLink(rows) {
  const csv = rows.map(row => row.map(cell => '"' + cell.replace(/"/g, '""') + '"').join(";")).join("\r\n");
  return "data:text/csv;charset=utf-8," + encodeURIComponent("\uFEFF" + csv + "\r\n");
}

export function DentalExample() {
  const { lang } = useI18n();
  const c = copy[lang];
  const modal = useRef(null);
  const [selected, setSelected] = useState(0);
  const rows = dentalRows(c);

  return (
    <>
      <button type="button" aria-haspopup="dialog" data-testid="dental-example"
        onClick={() => modal.current.showModal()}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 text-start text-sm font-bold text-azure hover:bg-blue-100">
        <FolderOpen aria-hidden="true" className="h-4 w-4 shrink-0" />{c.explore}
      </button>
      <dialog ref={modal} aria-labelledby="dental-title" aria-describedby="dental-hint" data-lenis-prevent=""
        onClick={event => { if (event.target === modal.current) modal.current.close(); }}
        className="m-auto w-[94vw] max-w-lg max-h-[92dvh] rounded-2xl bg-white p-0 text-navy shadow-2xl backdrop:bg-slate-950/70">
        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <p className="eyebrow">{c.example}</p>
            <button type="button" data-testid="dental-close" onClick={() => modal.current.close()} aria-label={c.close}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-slate-100 hover:bg-slate-200">
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
          <h3 id="dental-title" className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">{c.title}</h3>
          <p id="dental-hint" className="mt-2 text-sm leading-relaxed text-slate-600">{c.hint}</p>
          <div role="group" aria-label={c.labels[0]} className="mt-5 grid grid-cols-3 gap-1">
            {c.types.map((type, i) => (
              <button key={i} type="button" data-testid={"dental-file-" + i} aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                className="min-h-11 rounded-lg bg-slate-100 text-sm font-bold hover:bg-slate-200 aria-pressed:bg-navy aria-pressed:text-white">
                {type}
              </button>
            ))}
          </div>
          <dl aria-live="polite" aria-atomic="true" data-testid="dental-result"
            className="mt-3 space-y-3 rounded-xl bg-[#f4f8fd] p-4 text-sm">
            {rows[selected].slice(1).map((value, i) => (
              <div key={i}>
                <dt className="mb-1 text-xs font-medium text-slate-600">{c.labels[i + 1]}</dt>
                <dd className="font-semibold [overflow-wrap:anywhere]">
                  {i === 1 ? value : <bdi dir="ltr">{value}</bdi>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{c.rule}</p>
          <a data-testid="dental-download" href={csvLink([c.labels, ...rows])}
            download={"INFONEXUS-classement-dentaire-" + lang + ".csv"}
            className="primary-action mt-5 w-full py-3 text-center">
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />{c.download}
          </a>
        </div>
      </dialog>
    </>
  );
}

export function ClinicExample({ onContact }) {
  const { t, lang } = useI18n();
  const c = copy[lang];
  const [step, setStep] = useState(0);
  return (
    <>
      <article className="mt-9 grid items-center gap-6 rounded-2xl bg-navy px-4 py-6 text-white sm:p-8 lg:mt-12 lg:grid-cols-[1fr_1.2fr] lg:gap-12 lg:p-10">
        <div>
          <p className="text-sm font-bold text-blue-200">{c.clinic}</p>
          <h3 id="clinic-title" className="mt-2 text-balance text-xl font-bold tracking-tight sm:text-2xl">{c.journey}</h3>
        </div>
        <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <div role="group" aria-labelledby="clinic-title" className="flex flex-wrap gap-1.5 border-b border-white/20 pb-3">
            {c.steps.map(([title], i) => (
              <button key={i} type="button" aria-pressed={step === i} data-testid={"clinic-step-" + i}
                onClick={() => setStep(i)}
                className="inline-flex min-h-11 grow items-center justify-center gap-1.5 rounded-lg px-1.5 text-sm font-bold text-blue-100 hover:bg-white/10 aria-pressed:bg-white aria-pressed:text-navy sm:px-3">
                <span aria-hidden="true" className="text-xs opacity-80">{i + 1}</span>{title}
              </button>
            ))}
          </div>
          <p data-testid="clinic-result" aria-live="polite" className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-blue-100 sm:text-base">{c.steps[step][1]}</p>
        </div>
        <button type="button" data-testid="clinic-cta" onClick={() => onContact("clinique", "accompagnement")}
          className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-lg bg-white px-4 py-2 text-start text-sm font-bold text-navy hover:bg-blue-100">
          {c.contact}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 rtl:rotate-180" />
        </button>
      </article>
      <aside className="mt-6 flex flex-wrap items-center justify-center gap-x-4 text-center">
        <h3 className="font-semibold text-slate-700">{c.other}</h3>
        <button type="button" onClick={() => onContact("autre")} data-testid="other-cta"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-azure hover:text-navy">
          {t.specialties.other.action}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 rtl:rotate-180" />
        </button>
      </aside>
    </>
  );
}
