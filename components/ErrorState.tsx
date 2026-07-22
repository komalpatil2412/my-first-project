import Link from "next/link";

type ErrorStateProps = {
  title?: string;
  message?: string;
};

export default function ErrorState({
  title = "Something Went Wrong",
  message = "Please try again later.",
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-20 text-center">

      <h2 className="text-3xl font-bold text-red-600">
        {title}
      </h2>

      <p className="text-gray-600 mt-3">
        {message}
      </p>

      <Link
        href="/customers"
        className="mt-6 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
      >
        Back to Customers
      </Link>

    </div>
  );
}