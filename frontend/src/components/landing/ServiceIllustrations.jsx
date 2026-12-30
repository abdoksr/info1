function Illustration({ children }) {
  return (
    <svg viewBox="0 0 112 96" fill="none" strokeLinecap="round" strokeLinejoin="round"
      className="w-14 sm:w-24 lg:w-[6.25rem] h-auto shrink-0 sm:self-center" aria-hidden="true" focusable="false">
      <ellipse cx="54" cy="87" rx="42" ry="4" fill="#D9E7F5" />
      {children}
    </svg>
  );
}

export function Assessment() {
  return (
    <Illustration>
      <g transform="rotate(-6 48 48)">
        <rect x="17" y="10" width="59" height="73" rx="6" fill="#143661" />
        <rect x="21" y="14" width="51" height="65" rx="3" fill="white" />
        <rect x="33" y="5" width="27" height="14" rx="4" fill="#1984F2" />
        <path d="M41 12h11" stroke="#D1EAFF" strokeWidth="3" />
        {[31, 46, 61].map(y => (
          <g key={y} transform={`translate(29 ${y})`}>
            <path d="m0 0 3 3 6-7" stroke="#167ADD" strokeWidth="3" />
            <path d="M16 0h17" stroke="#9CB9D8" strokeWidth="4" />
          </g>
        ))}
      </g>
      <path d="m83 67 15 15" stroke="#0A355F" strokeWidth="9" />
      <circle cx="71" cy="54" r="20" fill="#DDF4FF" fillOpacity=".88" stroke="#147FEC" strokeWidth="6" />
      <path d="M60 52a12 12 0 0 1 11-10" stroke="white" strokeWidth="4" />
    </Illustration>
  );
}

export function Documents() {
  return (
    <Illustration>
      <path d="M9 27a6 6 0 0 1 6-6h21l10 9h42a6 6 0 0 1 6 6v42H15a6 6 0 0 1-6-6z" fill="#133963" />
      <rect x="20" y="19" width="53" height="50" rx="4" fill="#84C3FF" transform="rotate(-10 20 19)" />
      <rect x="36" y="8" width="50" height="60" rx="4" fill="white" stroke="#99BBD9" strokeWidth="2" />
      <path d="M45 20h14m-14 9h30m-30 8h24" stroke="#9FBEDC" strokeWidth="3.5" />
      <path d="m10 76 8-29a7 7 0 0 1 7-5h72q7 0 5 7l-8 28q-1 5-7 5H16q-7 0-6-6" fill="#127CED" />
      <path d="m11 74 8-27q1-4 7-4h70" stroke="#62B7FF" strokeWidth="2" />
      <path d="M56 55v14m-7-7h14" stroke="white" strokeWidth="5" />
    </Illustration>
  );
}

export function PracticeSoftware() {
  return (
    <Illustration>
      <rect x="5" y="12" width="90" height="63" rx="6" fill="#10335B" />
      <rect x="10" y="17" width="80" height="53" rx="2" fill="white" />
      <path d="M10 19q0-2 2-2h76q2 0 2 2v8H10z" fill="#157EEA" />
      <path d="M16 22h1m5 0h1m5 0h1" stroke="white" strokeWidth="2.5" />
      <path d="M23 32v33M38 32v33M53 32v33M68 32v33M14 42h72M14 53h72" stroke="#CFDFEF" strokeWidth="1.5" />
      <path d="M28 37h20M43 48h19M28 59h5" stroke="#47A6FB" strokeWidth="5" />
      <path d="M43 75h14l2 7H41z" fill="#82A3C5" />
      <path d="M34 83h33" stroke="#173C69" strokeWidth="4" />
      <rect x="70" y="40" width="34" height="46" rx="5" fill="#E2F3FF" stroke="#1B75CC" strokeWidth="2.5" />
      <path d="M87 48v10m-5-5h10" stroke="#0D69CD" strokeWidth="4" />
      <path d="M78 66h18m-18 7h12" stroke="#588BB9" strokeWidth="3" />
    </Illustration>
  );
}
