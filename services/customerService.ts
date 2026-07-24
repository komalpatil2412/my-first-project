import { Customer } from "@/types/customer";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export async function getCustomerById(
  id: number
): Promise<Customer | null> {
  const res = await fetch(
    `${BASE_URL}/api/customers/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return null;
  }

  return await res.json();
}

export async function updateCustomer(
  customer: Customer
) {
  const res = await fetch(
    `${BASE_URL}/api/customers/${customer.id}`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(customer),
    }
  );

  if (!res.ok) {
    throw new Error("Failed to update customer");
  }

  return await res.json();
}