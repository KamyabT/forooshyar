"use client";

import Link from "next/link";
import { format } from "date-fns-jalali";
import { Download, Trash } from "lucide-react";
import { deleteInvoice } from "@/services/invoices.service";
import { useIsMutating, useMutation, useMutationState } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

type Invoice = {
  id: number;
  invoiceNumber: string;
  invoiceCreationDate: string;
  invoicePaymentDate: string;
  customerName: string;
  customerLastName: string;
  price: number;
  paymentStatus: string;
  status: "paid" | "pending" | "rejected" | "canceled";
};

type InvoiceProps = {
  invoice: Invoice;
};

const statusDesigns = {
  paid: "bg-green-500 rounded-md py-1",
  pending: "bg-gray-300 rounded-md py-1",
  rejected: "bg-red-500 rounded-md py-1",
};

const statusLabels = {
  paid: "پرداخت شده",
  pending: "در انتظار پرداخت",
  rejected: "رد شده",
  canceled: "لغو شده",
};

export default function InvoicesListItem({ invoice, index }: InvoiceProps) {
  const router = useRouter();
  console.log(invoice, 55555);

  const items = invoice.expand.items;

  console.log(items, 7777);

  const billTotalAmount = items?.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const billTotalDiscount = items?.reduce(
    (acc, item) => acc + item.price * item.quantity * (item.discount / 100),
    0,
  );

  const netPaid = billTotalAmount - billTotalDiscount;

  const status = statusLabels[invoice.invoiceStatus];

  const deleteInvoiceMutation = useMutation({
    mutationKey: ["delete-invoice"],
    mutationFn: async () => {
      await deleteInvoice(invoice.id , invoice.expand.items);
    },
    onSuccess: () => {
      router.refresh();
    },
  });

  return (
    <div className="grid grid-cols-[25px_repeat(7,minmax(0,1fr))] items-center gap-2 px-2 bg-background border-b-1 border-b-gray-200 py-1 hover:bg-primary-hover">
      <Link
        href={`invoices/${invoice.id}`}
        className="text-center text-[16px] py-1 font-normal"
      >
        {(index + 1).toLocaleString("fa-IR")}
      </Link>
      <Link
        href={`invoices/${invoice.id}`}
        className="text-center text-[16px] py-1 font-normal"
      >
        {invoice.invoiceNumber}
      </Link>
      <div className="text-center text-[16px] py-1 font-normal">
        {format(invoice.invoiceCreationDate, "yyyy/MM/dd")}
      </div>
      <div className="text-center text-[16px] py-1 font-normal">
        {format(invoice.invoicePaymentDate, "yyyy/MM/dd")}
      </div>
      <div className="text-center text-[16px] py-1 font-normal">
        {`${invoice.customerName} ${invoice.customerLastName}`}
      </div>
      <div className="text-center text-[16px] py-1 font-normal">
        {netPaid.toLocaleString("fa-IR")}
      </div>
      <div className={`text-center text-[16px] py-1 font-normal `}>
        <span
          className={`${statusDesigns[invoice.invoiceStatus]} inline-flex justify-center w-32`}
        >
          {status}
        </span>
      </div>
      <div className="flex text-center text-[16px] py-1 font-normal justify-self-center gap-x-3">
        <Download />
        <span className="cursor-pointer">
          <Trash onClick={() => deleteInvoiceMutation.mutate()} />
        </span>
      </div>
    </div>
  );
}
