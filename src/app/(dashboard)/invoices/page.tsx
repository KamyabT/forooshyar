import type { Metadata } from "next";

import InvoicesList from "@/components/invoice/invoicesList";

export const metadata: Metadata = {
  title: "Invoices",
};

export default async function InvoicesPage({ searchParams }) {
  const params = await searchParams;
  return (
    <>
      <InvoicesList searchParams={params}/>
    </>
  );
}
