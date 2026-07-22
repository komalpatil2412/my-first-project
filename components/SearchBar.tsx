type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search by Name or Email..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border rounded-md px-4 py-2 w-full md:w-80"
    />
  );
}