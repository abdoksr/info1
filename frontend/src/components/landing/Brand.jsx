import { LOGO_URL } from "@/lib/siteData";

export default function Brand() {
  return (
    <span dir="ltr" className="inline-flex flex-col items-center gap-0.5">
      <img src={LOGO_URL} width="1513" height="861" alt="INFONEXUS" className="h-12 sm:h-14 w-auto object-contain" />
    </span>
  );
}
