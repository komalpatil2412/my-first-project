"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { Customer } from "@/types/customer";
import {
  customerSchema,
  CustomerFormData,
} from "@/lib/customerSchema";

type CustomerFormProps = {
  title: string;
  customer?: Customer;
};

export default function CustomerForm({
  title,
  customer,
}: CustomerFormProps) {

  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),

    defaultValues: {
      name: customer?.name || "",
      email: customer?.email || "",
      phone: customer?.phone || "",
      address: customer?.address || "",
      status: customer?.status || "Active",
    },
  });

 const onSubmit = async (data: CustomerFormData) => {

  try {

    if (customer) {

      const response = await fetch(
        `/api/customers/${customer.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(data),
        }
      );


      if (!response.ok) {
        throw new Error("Failed to update customer");
      }


      toast.success(
        "Customer Updated Successfully"
      );


    } else {


      const response = await fetch(
        "/api/customers",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(data),

        }
      );


      if (!response.ok) {
        throw new Error("Failed to add customer");
      }


      toast.success(
        "Customer Added Successfully"
      );

    }

    router.push("/customers");

    router.refresh();


  } catch (error) {


    console.error(error);


    toast.error(
      "Something went wrong."
    );


  }

};

  return (

    <div className="w-full max-w-xl mx-auto bg-white shadow-md rounded-lg p-4 md:p-6">

      <h2 className="text-2xl font-bold mb-6">
        {title}
      </h2>

      <form
        className="space-y-4"
        onSubmit={handleSubmit(onSubmit)}
      >

        <div>

          <label className="block mb-1 font-medium">
            Name
          </label>

          <input
            type="text"
            {...register("name")}
            className="w-full border rounded px-3 py-2"
          />

          {errors.name && (
            <p className="text-red-500 text-sm mt-1">
              {errors.name.message}
            </p>
          )}

        </div>

        <div>

          <label className="block mb-1 font-medium">
            Email
          </label>

          <input
            type="email"
            {...register("email")}
            className="w-full border rounded px-3 py-2"
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}

        </div>

        <div>

          <label className="block mb-1 font-medium">
            Phone
          </label>

          <input
            type="text"
            {...register("phone")}
            className="w-full border rounded px-3 py-2"
          />

          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">
              {errors.phone.message}
            </p>
          )}

        </div>

        <div>

          <label className="block mb-1 font-medium">
            Address
          </label>

          <textarea
            {...register("address")}
            className="w-full border rounded px-3 py-2"
          />

          {errors.address && (
            <p className="text-red-500 text-sm mt-1">
              {errors.address.message}
            </p>
          )}

        </div>

        <div>

          <label className="block mb-1 font-medium">
            Status
          </label>

          <select
            {...register("status")}
            className="w-full border rounded px-3 py-2"
          >
            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>

          </select>

          {errors.status && (
            <p className="text-red-500 text-sm mt-1">
              {errors.status.message}
            </p>
          )}

        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {customer
            ? "Update Customer"
            : "Save Customer"}
        </button>

      </form>

    </div>

  );
}