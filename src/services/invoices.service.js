import api from "../lib/axios";

export async function getInvoices(searchParams = {}) {
  try {
    const filters = [];

    if (searchParams.invoiceStatus) {
      filters.push(`invoiceStatus = "${searchParams.invoiceStatus}"`);
    }

    if (searchParams.search) {
      filters.push(`customerName ~ "${searchParams.search}"`);
    }

    return await api.get("/invoices/records", {
      params: {
        expand: "items",
        ...(filters.length && {
          filter: filters.join(" && "),
        }),
      },
    });
  } catch (error) {
    console.log("error in getting invoices");
    throw error;
  }
}

export async function getInvoice(invoiceId) {
  try {
    return await api.get(`/invoices/records/${invoiceId}`, {
      params: {
        expand: "items",
      },
    });
  } catch (error) {
    console.log("error in getting requested invoice");
    throw error;
  }
}

export async function createInvoice(invoice) {
  try {
    return await api.post(`/invoices/records`, {
      ...invoice,
    });
  } catch (error) {
    console.log("error in creating invoice");
    throw error;
  }
}

export async function deleteInvoice(invoiceId, items) {
  try {
    const requests = [
      {
        method: "DELETE",
        url: `/api/collections/invoices/records/${invoiceId}`,
      },
    ];

    items.forEach((item) => {
      requests.push({
        method: "DELETE",
        url: `/api/collections/invoice_items/records/${item.id}`,
      });
    });

    return await api.post("http://127.0.0.1:8090/api/batch", {
      requests,
    });
  } catch (error) {
    console.log("BATCH ERROR DETAILS:", JSON.stringify(error.response?.data, null, 2));
    throw error;
  }
}

export async function createItems(items) {
  try {
    const requests = items.map((item) => ({
      method: "POST",
      url: "/api/collections/invoice_items/records",
      body: {
        productName: item.productName,
        productDescription: item.productDescription,
        quantity: item.quantity,
        price: item.price,
        discount: item.discount,
      },
    }));

    console.log(requests, "batch reqs");

    return await api.post("http://127.0.0.1:8090/api/batch", {
      requests,
    });
  } catch (error) {
    console.log("error in creating invoice items");
    throw error;
  }
}
