import CustomerForm from "@/components/CustomerForm";
import { getCustomerById } from "@/services/customerService";

export default async function EditCustomerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const customer = getCustomerById(Number(id));

  if (!customer) {
    return <h1>Customer Not Found</h1>;
  }

  return (
    <CustomerForm
      title="Edit Customer"
      customer={customer}
    />
  );
}