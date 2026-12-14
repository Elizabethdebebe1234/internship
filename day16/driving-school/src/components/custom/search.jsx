export function Search({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by student name..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full max-w-sm px-3 py-2 border rounded-md text-sm"
    />
  );
}
