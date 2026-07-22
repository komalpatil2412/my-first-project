import { Customer } from "@/types/customer";
import StatusBadge from "./StatusBadge";
import Link from "next/link";

type Props = {
  customers: Customer[];
};

export default function CustomerTable({
  customers,
}: Props) {
  return (
    <div className="overflow-x-auto">
    <table className="min-w-full border">

      <thead className="bg-gray-100">

        <tr>

          <th className="border p-2">Name</th>

          <th className="border p-2">Email</th>

          <th className="border p-2">Phone</th>

          <th className="border p-2">Address</th>

          <th className="border p-2">Status</th>

          <th className="border p-2">Action</th>

        </tr>

      </thead>

      <tbody>

        {customers.map((customer) => (

          <tr key={customer.id}>

            <td className="border p-2">
              {customer.name}
            </td>

            <td className="border p-2">
              {customer.email}
            </td>

            <td className="border p-2">
              {customer.phone}
            </td>

            <td className="border p-2">
               {customer.address}
            </td>

            <td className="border p-2">
              <StatusBadge
                status={customer.status}
              />
            </td>

            <td className="px-3 py-2">
            <div className="flex flex-col md:flex-row gap-2">
             <Link
                 href={`/customers/${customer.id}`}
                 className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                  View
             </Link>

              {/* <button className="bg-blue-500 text-white px-2 py-1 rounded">
                Edit
              </button> */}

              <Link
                 href={`/customers/edit/${customer.id}`}
                 className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">
                Edit
              </Link>
            </div>
            </td>

          </tr>

        ))}

      </tbody>

    </table>
    </div>
  );
}