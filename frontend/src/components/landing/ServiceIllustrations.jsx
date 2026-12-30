import { useI18n } from "@/lib/i18n";
import tools from "@/assets/outils.webp";
import records from "@/assets/classement.webp";
import laptop from "@/assets/portable.webp";

const frame = "relative overflow-hidden rounded-2xl sm:rounded-3xl ring-1 ring-black/5 aspect-[8/5] w-full";

export function Assessment({ alt }) {
  return <img src={tools} alt={alt} width="1100" height="702" className={`${frame} object-cover`} loading="lazy" />;
}

export function Documents({ alt }) {
  return <img src={records} alt={alt} width="1100" height="734" className={`${frame} object-cover`} loading="lazy" />;
}

function SchedulePreview() {
  const { lang, t } = useI18n();
  const copy = t.expertise.agenda;
  const rtl = lang === "ar";
  // The graphic and the photograph share the same coordinate system in both languages.
  return (
    <svg className="absolute inset-0 w-full h-full" aria-hidden="true" focusable="false" viewBox="0 0 1400 933">
      <g transform="translate(397 441) rotate(-0.35)" fontWeight="700">
        <rect width="523" height="326" fill="#f4f8ff" />
        <rect width="523" height="82" fill="#082448" />
        <text x={rtl ? 493 : 30} y="54" fill="white" fontSize="35">{copy.heading}</text>
        <text x={rtl ? 26 : 497} y="52" textAnchor="end" fill="#b5dafe" fontSize="28">{copy.sample}</text>
        {copy.visits.map((visit, i) => (
          <g key={i} transform={`translate(23 ${104 + i * 108})`}>
            <rect width="477" height="92" rx="11" fill="white" stroke="#d2e1f3" strokeWidth="2" />
            <rect x={rtl ? 467 : 2} y="10" width="8" height="72" rx="4" fill={i ? "#17917e" : "#157ce9"} />
            <text x={rtl ? 387 : 90} y="58" textAnchor="middle" direction="ltr" fill="#0962ba" fontSize="34">
              {i ? "11:00" : "09:30"}
            </text>
            <text x={rtl ? 309 : 168} y="58" fill="#193453" fontSize="34">{visit}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function PracticeSoftware({ alt }) {
  return (
    <div className={frame}>
      <div className="absolute bottom-0 left-[-20.6%] w-[150%]">
        <img src={laptop} alt={alt} width="1400" height="933" className="w-full" loading="lazy" />
        <SchedulePreview />
      </div>
    </div>
  );
}
