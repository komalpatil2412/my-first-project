import Link from "next/link";
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-4xl font-bold">Customer Management System</h1>
      <Link href="/customers">
      <button
        className="bg-blue-600 text-white px-10 py-3 rounded hover:bg-blue-700">  
        Start
      </button>
      </Link>
    </main>
  );
}