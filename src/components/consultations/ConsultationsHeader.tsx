function CalendarIllustration() {
  return (
    <svg viewBox="0 0 56 48" className="h-10 w-12 shrink-0 sm:h-12 sm:w-14" aria-hidden="true">
      {/* Calendar page */}
      <path
        d="M10 12h36a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"
        fill="#E3EFFB"
        stroke="#486D91"
        strokeWidth="1.6"
      />
      {/* Binder rings */}
      <path d="M18 8v8M28 8v8M38 8v8" stroke="#486D91" strokeWidth="1.6" strokeLinecap="round" />
      {/* Header strip */}
      <path d="M6 22h44" stroke="#486D91" strokeWidth="1.6" />
      {/* Date marks */}
      <circle cx="17" cy="30" r="2.2" fill="#FCE6D9" stroke="#C2765A" strokeWidth="1.2" />
      <circle cx="28" cy="30" r="2.2" fill="#E2F3EB" stroke="#2E6B4F" strokeWidth="1.2" />
      {/* Heart on the calendar */}
     <path d="M40 34s-4-2.4-4-4.9a2.1 2.1 0 0 1 4-1.1 2.1 2.1 0 0 1 4 1.1c0 2.5-4 4.9-4 4.9z" fill="#E68A9F" />
    </svg>
  );
}

export default function ConsultationsHeader() {
  return (
    <div className="z-20 -mx-4 flex items-center gap-3 border-b border-community-border bg-community-background px-4 py-4 sm:-mx-6 sm:gap-4 sm:px-6">
      <CalendarIllustration />

      <div className="min-w-0">
        <h1 className="text-[26px] font-bold leading-tight text-community-text sm:text-[31px]">
          Consultations
        </h1>
        <p className="mt-0.5 text-[15px] text-community-subtle sm:text-base">
          Talk to an expert when you need one.
        </p>
      </div>
    </div>
  );
}
