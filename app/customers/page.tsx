"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import SearchBar from "@/components/SearchBar";
import StatusFilter from "@/components/StatusFilter";
import CustomerTable from "@/components/CustomerTable";
import EmptyState from "@/components/EmptyState";
import Loader from "@/components/Loader";
import ErrorState from "@/components/ErrorState";

import { Customer } from "@/types/customer";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  useEffect(() => {
    async function loadCustomers() {
      try {
        setLoading(true);

        const response = await fetch("/api/customers");

        if (!response.ok) {
          throw new Error("Failed to fetch customers");
        }

        const data = await response.json();

        setCustomers(data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadCustomers();
  }, []);

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || customer.status === status;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center 'min-h-[400px]'">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to Load Customers"
        message="Something went wrong while loading customer data."
      />
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">

      <div className="flex flex-col md:flex-row gap-4 mb-6 items-start md:items-center justify-between">

        <h1 className="text-3xl font-bold">
          Customer Management
        </h1>

        <Link
          href="/customers/add"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Customer
        </Link>

      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">

        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <StatusFilter
          value={status}
          onChange={setStatus}
        />

      </div>

      {filteredCustomers.length > 0 ? (
        <CustomerTable customers={filteredCustomers} />
      ) : (
        <EmptyState />
      )}

    </div>
  );
}