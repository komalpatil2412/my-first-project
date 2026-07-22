import { customers } from "@/data/customers";
import { Customer } from "@/types/customer";

export const getCustomers = (): Customer[] => {
  return customers;
};

export const getCustomerById = (
  id: number
): Customer | undefined => {
  return customers.find((c) => c.id === id);
};

export const addCustomer = (
  customer: Customer
): void => {
  customers.push(customer);
};

export const updateCustomer = (
  updatedCustomer: Customer
): void => {
  const index = customers.findIndex(
    (c) => c.id === updatedCustomer.id
  );

  if (index !== -1) {
    customers[index] = updatedCustomer;
  }
};