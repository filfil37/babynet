export default function SchedulingSteps() {
  const steps = [
    { number: "1", text: "Find an expert" },
    { number: "2", text: "Choose time that works for you" },
    { number: "3", text: "Enter payment details" },
  ];

  return (
    <div className="mt-6 flex flex-col justify-evenly gap-4 sm:flex-row">
      {steps.map((step) => (
        <div
          key={step.number}
          className="m-auto w-64 rounded-2xl border border-community-border bg-white p-5 text-center shadow-sm"
        >
          <span className="rounded-full bg-community-light px-2.5 py-0.5 text-sm font-semibold text-community-primary-hover">
            {step.number}
          </span>
          <p className="mt-2 text-[15px] font-medium text-community-text">{step.text}</p>
        </div>
      ))}
    </div>
  );
}
