export default function CommunityInfo() {
  return (
    <aside aria-label="About this community" className="hidden w-[270px] shrink-0 pt-[108px] xl:block">
      <div className="sticky top-6 rounded-2xl bg-community-header p-[22px]">
        <h2 className="text-base font-semibold text-community-text">About Community</h2>
        <p className="mt-2 text-sm leading-relaxed text-community-subtle">
          A place for parents of children aged 0–3 to ask questions, share experiences and support each other.
        </p>

        <h2 className="mt-5 border-t border-community-border pt-4 text-base font-semibold text-community-text">
          Community guidelines
        </h2>
        <ol className="mt-2.5 flex list-decimal flex-col gap-2 pl-5 text-sm text-community-body">
          <li>Be kind and respectful.</li>
          <li>Share experiences, not judgment.</li>
          <li>You can post anonymously.</li>
          <li>Advice here doesn’t replace a doctor.</li>
        </ol>
      </div>
    </aside>
  );
}
