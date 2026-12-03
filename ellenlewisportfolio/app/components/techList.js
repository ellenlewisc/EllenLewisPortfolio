export default function TechList({ items, className = "" }) {
  if (!items.length) return null;

  return <p className={`mt-4 text-[0.95rem] font-medium text-lead-soft ${className}`}>{items.join(", ")}</p>;
}
