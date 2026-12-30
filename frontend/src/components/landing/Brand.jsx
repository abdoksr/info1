import { LOGO_URL } from "@/lib/siteData";

export default function Brand() {
  return (
    <span dir="ltr" className="inline-flex items-center gap-1.5 sm:gap-2">
      <span className="relative block overflow-hidden w-8 h-8 sm:w-10 sm:h-10">
        <img src={LOGO_URL} width="256" height="256" alt="" className="absolute max-w-none w-[190%] -left-[50%] -top-[48%]" />
      </span>
      <span className="font-display font-extrabold tracking-[-0.04em] text-[17px] sm:text-[21px] text-navy">INFO<span className="text-azure">NEXUS</span></span>
    </span>
  );
}
