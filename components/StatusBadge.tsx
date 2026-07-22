type StatusBadgeProps = {
  status: "Active" | "Inactive";
};

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  return (
    <span
      className={`px-5 py-1 rounded-full text-white text-sm
      ${
        status === "Active"
          ? "bg-green-700"
          : "bg-red-600"
        
      }`
    }
    >
      {status}
    </span>
  );
}