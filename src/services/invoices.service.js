import api from "../lib/axios";

export function getInvoices() {
  return api.get("/invoices/records?expand=items");
}

export function getInvoice(invoiceId) {
  return api.get(`/invoices/records/${invoiceId}`, {
    params: {
      expand: "items",
    },
  });
}

export function createInvoice(invoice) {
  return api.post(`/invoices/records`, {
    ...invoice,
  });
}

export function createItems(items) {
  const requests = items.map((item) => ({
    method: "POST",
    url: "/api/collections/invoice_items/records",
    body: {
      productName: item.productName,
      productDescription: item.productDescription,
      quantity: item.quantity,
      price: item.price,
      discount: item.discount
    },
  }));

  console.log(requests , "batch reqs")

  return api.post("http://127.0.0.1:8090/api/batch", {
    requests,
  });
}