/** Scroll targets for nav hash links until later steps replace with real sections. */
const PLACEHOLDERS = [
  { id: 'compare', label: 'Compare — Step 9' },
  { id: 'faq', label: 'FAQ — Step 9' },
];

export function SectionAnchors() {
  return (
    <div className="wrap border-t border-[color:var(--line)] py-14">
      <p className="mb-6 font-mono text-xs uppercase tracking-widest text-ink-3">
        Nav hash targets (placeholders)
      </p>
      <ul className="space-y-6">
        {PLACEHOLDERS.map(({ id, label }) => (
          <li key={id} id={id} className="scroll-mt-28 text-sm text-ink-2">
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}