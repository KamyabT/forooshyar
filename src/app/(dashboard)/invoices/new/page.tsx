"use client";

import BusinessBox from "@/components/invoice/BusinessBox";
import CustomerBox from "@/components/invoice/CustomerBox";
import InvoiceDetail from "@/components/invoice/InvoiceDetail";
import InvoiceItems from "@/components/invoice/InvoiceItems";
import OperationsBox from "@/components/invoice/OperationsBox";
import CalculationBox from "@/components/invoice/CalculationBox";
import PageHeader from "@/components/ui/pageHeader";
import CommentsBox from "@/components/invoice/CommentsBox";
import { InvoiceItemType, CustomerType } from "@/types";
import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import InvoiceDocument from "@/components/invoice/InvoiceDocument";
import billNumberGenerator from "../../../../components/invoice/utils/billNumberGenerator";
import { useMutation } from "@tanstack/react-query";

import { createInvoice, createItems } from "@/services/invoices.service";
import { ca } from "zod/locales";

const InvoiceGeneratorPage = () => {
  const [items, setItems] = useState<InvoiceItemType[]>([]);

  const [customerInfo, setCustomerInfo] = useState<CustomerType>({
    customerName: "",
    customerLastName: "",
    phone: "",
    address: "",
  });

  const [invoiceIdentity, setInvoiceIdentity] = useState({
    invoiceNumber: billNumberGenerator(),
    invoiceCreationDate: "",
    invoicePaymentDate: "",
    invoiceStatus: "pending",
  });

  const invoicesMutation = useMutation({
    mutationFn: async (items) => {
      const invoiceItems = await createItems(items);

      const itemsId = invoiceItems.data.map((item) => {
        return item.body.id;
      });

      const invoiceFinalData = {
        items: [...itemsId],
        ...customerInfo,
        ...invoiceIdentity,
      };

      const invoice = await createInvoice(invoiceFinalData);

      // return {};
    },
    onSuccess: (data) => {
      console.log("Order:", data);
      console.log("Shipping:", data);
    },

    onError: (error) => {
      console.log("Error:", error);
    },
  });

  // const invoiceMutation = useMutation({
  //   mutationFn: (finalCreationData) => createInvoice(finalCreationData),
  //   onSuccess: (data) => {
  //     console.log("Invoice created", data);
  //   },

  //   onError: (error) => {
  //     console.log("Error:", error);
  //   },
  // });

  // const itemsMutation = useMutation({
  //   mutationFn: (items) => createItems(items),
  //   onSuccess: (data) => {
  //     console.log("Items created", data);
  //     return data;
  //   },
  //   onError: (error) => {
  //     console.log("Error:", error);
  //   },
  // });

  function handleClearItems() {
    setItems([
      {
        id: crypto.randomUUID(),
        productName: "",
        productDescription: "",
        quantity: 1,
        price: 0,
        discount: 0,
      },
    ]);
    setInvoiceIdentity({
      invoiceNumber: billNumberGenerator(),
      invoiceCreationDate: "",
      invoicePaymentDate: "",
      invoiceStatus: "pending",
    });
    setCustomerInfo({
      customerName: "",
      customerLastName: "",
      phone: "",
      address: "",
    });
  }

  function customerValidation(): string | null {
    if (
      customerInfo.customerName.trim() === "" ||
      customerInfo.customerLastName.trim() === "" ||
      customerInfo.phone.trim() == "" ||
      customerInfo.address.trim() == ""
    ) {
      return "لطفا اطلاعات مشتری را تکمیل کنید";
    } else {
      return null;
    }
  }

  function invoiceValidation(): string | null {
    if (
      invoiceIdentity.invoiceNumber.trim() === "" ||
      invoiceIdentity.invoiceCreationDate.trim() === "" ||
      invoiceIdentity.invoicePaymentDate.trim() === ""
    ) {
      return "لطفا اطلاعات فاکتور را تکمیل کنید";
    }
    if (invoiceIdentity.invoiceCreationDate > invoiceIdentity.invoicePaymentDate) {
      return "تاریخ پرداخت فاکتور نمی‌تواند قبل از تاریخ صدور فاکتور باشد";
    }
    return null;
  }

  function itemLengthValidation(): string | null {
    if (items.length === 0) {
      return "لطفا حداقل یک محصول اضافه کنید";
    } else {
      return null;
    }
  }

  function phoneValidation(): boolean {
    const isMobile = /^09\d{9}$/.test(customerInfo.phone.trim());
    const isLandline = /^0\d{10}$/.test(customerInfo.phone.trim());
    return isMobile || isLandline;
  }

  function invoiceItemsValidation(): string | null {
    if (items.some((item) => item.discount < 0 || item.discount > 100)) {
      return "تخفیف نمیتواند منفی یا بیشتر از 100 درصد باشد";
    }
    if (items.some((item) => item.productName.trim() === "")) {
      return "لطفا نام محصول را وارد کنید";
    }
    if (items.some((item) => item.price <= 0)) {
      return "قیمت محصول نمی‌تواند صفر یا منفی باشد";
    }
    if (items.some((item) => item.quantity <= 0)) {
      return "تعداد محصول نمی‌تواند صفر یا منفی باشد";
    } else {
      return null;
    }
  }

  async function invoicePdfGenerator() {
    const finalData = {
      items: [...items],
      ...customerInfo,
      ...invoiceIdentity,
    };

    const blob = await pdf(<InvoiceDocument data={finalData} />).toBlob();
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "invoice.pdf";
    a.click();

    URL.revokeObjectURL(url);
  }

  async function handleGenerateInvoice() {
    /***********Not Empty Check**********/
    const itemLengthValidationCheck: string | null = itemLengthValidation();
    const customerValidationCheck: string | null = customerValidation();
    const invoiceValidationCheck: string | null = invoiceValidation();
    const invoiceItemsValidationCheck: string | null = invoiceItemsValidation();

    if (customerValidationCheck !== null) return alert(customerValidationCheck);
    if (invoiceValidationCheck !== null) return alert(invoiceValidationCheck);
    if (itemLengthValidationCheck !== null) return alert(itemLengthValidationCheck);

    // /***********Phone Check**********/
    const phoneValidationCheck: boolean = phoneValidation();
    console.log("phoneValidationCheck", phoneValidationCheck);
    if (!phoneValidationCheck)
      return alert(
        "لطفا شماره تلفن را به درستی وارد کنید. (مثال: 09123456789 یا 02111223344)",
      );

    // /***********Invoice Items Check**********/

    if (invoiceItemsValidationCheck !== null) {
      return alert(invoiceItemsValidationCheck);
    }
    /*********************/

    // const response = await itemsMutation.mutateAsync(items);

    // console.log("Mutation result:", response);
    // console.log("Response data:", response?.data);
    // const itemsId = response.data.map((item) => {
    //   console.log(item.body.id, 4444);

    //   return item.body.id;
    // });

    // const finalData = {
    //   items: [...items],
    //   ...customerInfo,
    //   ...invoiceIdentity,
    // };

    // const finalCreationData = {
    //   items: [...itemsId],
    //   ...customerInfo,
    //   ...invoiceIdentity,
    // };

    // invoicesMutation.mutate(items);
    submitInvoice()

    // invoiceMutation.mutate(finalCreationData);

    // handleClearItems()
  }

  async function submitInvoice() {
    try {
      invoicesMutation.mutate(items);

      invoicePdfGenerator();
    } catch (error) {}
  }

  return (
    <>
      <PageHeader
        title="فاکتور جدید"
        description="اطلاعات فاکتور را تکمیل کنید و فاکتور خود را صادر نمایید"
      />

      <section className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 my-5">
        <InvoiceDetail
          invoiceIdentity={invoiceIdentity}
          setInvoiceIdentity={setInvoiceIdentity}
        />
        <CustomerBox customerInfo={customerInfo} setCustomerInfo={setCustomerInfo} />
        <BusinessBox />
      </section>
      <section>
        <InvoiceItems items={items} setItems={setItems} />
      </section>
      <section className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 my-5">
        <OperationsBox
          onClearItems={handleClearItems}
          onGenerateInvoice={handleGenerateInvoice}
        />
        <CalculationBox items={items} />
        <CommentsBox />
      </section>
      {/* <InvoicePdf data={items} /> */}
    </>
  );
};

export default InvoiceGeneratorPage;
