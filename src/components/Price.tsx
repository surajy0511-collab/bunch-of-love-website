export function Price({ value }: { value: number | null }) {
  if (value === null) return <span>On enquiry</span>;

  return (
    <span className="whitespace-nowrap">
      <span className="mr-[0.08em] font-sans text-[0.78em] font-normal">₹</span>
      {new Intl.NumberFormat('en-IN').format(value)}
    </span>
  );
}
