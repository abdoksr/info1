import { useState } from "react";
import { ChevronDown, Download } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { comparison } from "@/lib/trial.mjs";

const words = {
  fr: {
    title: "Comparer les résultats de mon essai",
    intro: "Avec la même personne et les mêmes dossiers fictifs, chronométrez chaque tâche selon les deux méthodes. Saisissez les secondes entières et le nombre d’erreurs, y compris zéro. Laissez les tâches non testées entièrement vides.",
    fields: ["Actuel · secondes","Prototype · secondes","Actuel · erreurs","Prototype · erreurs"],
    invalid: "Complétez chaque ligne commencée avec des nombres entiers. Les durées doivent être positives.",
    empty: "Remplissez une ligne pour comparer les deux méthodes.",
    count: "Tâches comparées", time: "Durée cumulée en secondes", errors: "Nombre total d’erreurs",
    change: "Écart du prototype par rapport à la méthode actuelle",
    export: "Exporter mes résultats en CSV", reset: "Effacer les mesures",
    privacy: "Calcul sur cet appareil. Rien n’est envoyé à INFONEXUS. Exportez vos mesures avant de quitter la page.",
    note: "Ces résultats décrivent uniquement votre essai et ne valent pas autorisation de publication.",
    total: "Total des tâches testées", measure: "Mesure", before: "Actuel", after: "Prototype", delta: "Écart",
  },
  ar: {
    title: "مقارنة نتائج تجربتي",
    intro: "يُنجز الشخص نفسه كل مهمة بالطريقتين على الملفات الافتراضية نفسها. سجّلوا المدة بالثواني الكاملة وعدد الأخطاء ولو كان صفراً. اتركوا سطر المهمة التي لم تُجرّب فارغاً بالكامل.",
    fields: ["حالياً · ثوانٍ","النموذج · ثوانٍ","حالياً · أخطاء","النموذج · أخطاء"],
    invalid: "أكملوا كل سطر بدأتموه بأعداد صحيحة. يجب أن تكون المدة أكبر من صفر.",
    empty: "أكملوا سطراً لمقارنة الطريقتين.",
    count: "المهام المقارَنة", time: "المدة الإجمالية بالثواني", errors: "مجموع الأخطاء",
    change: "الفرق بين النموذج والطريقة الحالية", export: "تنزيل نتائج التجربة بصيغة CSV", reset: "مسح القياسات",
    privacy: "الحساب على جهازكم فقط. لا تُرسل النتائج إلى إنفونكسوس. نزّلوا القياسات قبل مغادرة الصفحة.",
    note: "تخص النتائج تجربتكم فقط ولا تمنح إذناً بالنشر.",
    total: "مجموع المهام المجرّبة", measure: "المقياس", before: "حالياً", after: "النموذج", delta: "الفرق",
  },
};

function sign(n) { return n > 0 ? "+" + n : String(n); }

export default function Trial({ tasks, headers }) {
  const {lang} = useI18n();
  const c = words[lang];
  const blank = () => tasks.map(() => ["","","",""]);
  const [rows,setRows] = useState(blank);
  const result = comparison(rows);
  const csv = result.sums && [
    headers, ...rows.flatMap((row,i) => row[0] ? [[tasks[i],...row]] : []),
    [c.total,...result.sums], [], [c.measure,c.before,c.after,c.delta],
    [c.time,result.sums[0],result.sums[1],-result.seconds],
    [c.errors,result.sums[2],result.sums[3],-result.errors],
    [c.note],
  ].map(row => row.join(";")).join("\r\n");

  return (
    <details className="mt-4 rounded-xl border border-slate-200 bg-white px-4 sm:px-7 group" data-testid="trial">
      <summary className="flex items-center justify-between gap-2 min-h-14 cursor-pointer py-3 text-start font-bold text-navy">
        {c.title}<ChevronDown className="w-5 h-5 shrink-0 text-azure group-open:rotate-180" aria-hidden="true" />
      </summary>
      <p className="max-w-3xl mb-4 text-sm leading-6 text-slate-700">{c.intro}</p>
      <div className="grid gap-4 lg:grid-cols-3">
        {tasks.map((task,i) => (
          <fieldset key={i} className="bg-slate-50 p-3 rounded-xl min-w-0">
            <legend className="font-bold text-sm text-navy">{task}</legend>
            <div className="grid grid-cols-2 gap-3">
              {rows[i].map((value,j) => (
                <label key={j} className="flex flex-col justify-end gap-1 text-xs font-semibold text-slate-700">
                  {c.fields[j]}
                  <input type="text" inputMode="numeric" autoComplete="off" dir="ltr" maxLength={6}
                    data-testid={"trial-" + i + "-" + j} value={value}
                    className="h-11 w-full rounded-md border border-slate-300 px-2 text-base text-navy"
                    onChange={event => {
                      const next = event.target.value.replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/[۰-۹]/g,d=>String(d.charCodeAt(0)-1776));
                      if (/^\d*$/.test(next)) setRows(rows.map((r,k) => i===k ? r.map((v,l) => j===l ? next : v) : r));
                    }} />
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-5 text-sm" aria-live="polite" data-testid="trial-result">
        {result.sums ? <>
          <p className="font-bold text-navy">{c.count} · {result.complete} / {tasks.length}</p>
          <table className="my-3 w-full max-w-2xl text-start text-xs sm:text-sm">
            <caption className="text-start py-2">{c.change}</caption>
            <thead><tr>{[c.measure,c.before,c.after,c.delta].map(h => <th className="py-2 text-start" key={h}>{h}</th>)}</tr></thead>
            <tbody>{[c.time,c.errors].map((label,i) => (
              <tr className="border-t border-slate-200" key={i}>
                <th scope="row" className="py-2 pe-2 text-start">{label}</th>
                {[result.sums[2*i],result.sums[2*i+1],sign(i ? -result.errors : -result.seconds)].map((v,n) =>
                  <td key={n} className="py-2 pe-1 tabular-nums"><bdi dir="ltr">{v}</bdi></td>)}
              </tr>
            ))}</tbody>
          </table>
          <p>{c.note}</p>
        </> : <p className={result.invalid ? "text-amber-900" : "text-slate-600"}>{result.invalid ? c.invalid : c.empty}</p>}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-6 text-sm">
        {csv && <a data-testid="trial-csv" className="primary-action py-2" download={"INFONEXUS-mesures-" + lang + ".csv"}
          href={"data:text/csv;charset=utf-8,"+encodeURIComponent("\uFEFF"+csv)}>
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />{c.export}
        </a>}
        <button type="button" className="min-h-11 underline underline-offset-4 text-slate-700" data-testid="trial-clear" onClick={()=>setRows(blank())}>{c.reset}</button>
      </div>
      <p className="mt-3 pb-5 text-xs leading-5 text-slate-600">{c.privacy}</p>
    </details>
  );
}
