import Link from "next/link";
import { FaArrowLeft, FaEdit, FaUserCircle } from "react-icons/fa";

import { getCustomerById } from "@/services/customerService";

import ErrorState from "@/components/ErrorState";

export default async function CustomerDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;

const customer = await getCustomerById(Number(id));

  if (!customer) {
    return (
      <div className="text-center mt-20">

        <ErrorState
      title="Customer Not Found"
      message="The customer not exist."
    />
      </div>
    );
  }

  return (

    <div className="max-w-3xl mx-auto mt-10">

      <div className="bg-white shadow-lg rounded-xl p-8">

        <div className="flex flex-col items-center">

          <FaUserCircle
            className="text-blue-600 mb-4"
            size={90}
          />

          <h1 className="text-3xl font-bold">
            {customer.name}
          </h1>

          <span
            className={`mt-3 px-4 py-1 rounded-full text-white
            ${
              customer.status === "Active"
                ? "bg-green-500"
                : "bg-red-500"
            }`}
          >
            {customer.status}
          </span>

        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div>

            <p className="font-semibold">
              Email
            </p>

            <p className="text-gray-600">
              {customer.email}
            </p>

          </div>

          <div>

            <p className="font-semibold">
              Phone
            </p>

            <p className="text-gray-600">
              {customer.phone}
            </p>

          </div>

          <div>

            <p className="font-semibold">
              Address
            </p>

            <p className="text-gray-600">
              {customer.address}
            </p>

          </div>

          <div>

            <p className="font-semibold">
              Customer Id
            </p>

            <p className="text-gray-600">
              #{customer.id}
            </p>

          </div>

        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-between mt-10">

          <Link
            href="/customers"
            className="flex items-center gap-2 bg-gray-600 text-white px-5 py-2 rounded hover:bg-gray-700"
          >
            <FaArrowLeft />

            Back
          </Link>

          <Link
            href={`/customers/edit/${customer.id}`}
            className="flex items-center gap-2 bg-yellow-500 text-white px-5 py-2 rounded hover:bg-yellow-600"
          >
            <FaEdit />

            Edit Customer
          </Link>

        </div>

      </div>

    </div>

  );
}