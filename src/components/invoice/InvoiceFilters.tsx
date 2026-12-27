"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function InvoiceFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();

  function handleFilterChange(e) {
    const params = new URLSearchParams(searchParams.toString());

    if (e.target.value === "all" || e.target.value === "") {
      params.delete("invoiceStatus");
      params.delete("search");
    } else {
      params.set(`${e.target.name}`, e.target.value);
    }
    console.log(params.toString(), 9999);
    router.push(`/invoices?${params.toString()}`);
  }

  //   function handleFilterChange(status) {
  //   const params = new URLSearchParams(searchParams.toString());

  //   if (status === "all") {
  //     params.delete("status");
  //   } else {
  //     params.set("status", status);
  //   }
  //   router.push(`/invoices?${params.toString()}`);
  // }

  return (
    <div className="grid gap-x-3 grid-cols-[3fr_repeat(2,minmax(0,1fr))] mb-3">
      <div>
        <input
          className="border-1 border-gray-200 w-full px-3 py-3 rounded-lg p-4 shadow-md bg-background focus:outline-none focus:border-blue-300"
          type="text"
          name="search"
          id=""
          placeholder="جستجو..."
          onChange={(e) => handleFilterChange(e)}
        />
      </div>
      <div>
        <select
          className="border-1 border-gray-200 w-full px-3 py-3 rounded-lg p-4 shadow-md bg-background focus:outline-none focus:border-blue-300"
          name="invoiceStatus"
          id=""
          value={searchParams.get("invoiceStatus") || "all"}
          onChange={(e) => handleFilterChange(e)}
        >
          <option value="all">همه</option>
          <option value="pending">در انتظار پرداخت</option>
          <option value="canceled">لغو شده</option>
          <option value="rejected">پرداخت نشده</option>
          <option value="paid">پرداخت شده</option>
        </select>
      </div>
      <div>
        <input
          className="border-1 border-gray-200 w-full px-3 py-3 rounded-lg p-4 shadow-md bg-background focus:outline-none focus:border-blue-300"
          type="date"
        />
      </div>
      <div></div>
    </div>
  );
}
