import { ReceiptText } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import DatePicker from "../ui/DatePicker";
import gregorian from "react-date-object/calendars/gregorian";
import gregorian_en from "react-date-object/locales/gregorian_en";

/*********Types Start**********/

type invoiceIdentityProps = {
  invoiceNumber: string;
  invoiceCreationDate: string;
  invoicePaymentDate: string;
};

interface InvoiceDetailProps {
  invoiceIdentity: invoiceIdentityProps;
  setInvoiceIdentity: Dispatch<SetStateAction<invoiceIdentityProps>>;
}

/*********Types End**********/

const InvoiceDetail = ({ invoiceIdentity, setInvoiceIdentity }: InvoiceDetailProps) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex items-center mb-3 gap-2">
        <ReceiptText />
        <h3>اطلاعات فاکتور</h3>
      </div>
      <form className="flex flex-col gap-2 w-full" action="">
        <div className="flex justify-between w-full">
          <label className="" htmlFor="invoiceNumber">
            شماره فاکتور
          </label>
          <input
            type="text"
            id="invoiceNumber"
            className="w-1/2  border border-gray-300 text-left px-3 py-1 rounded-md"
            value={invoiceIdentity.invoiceNumber}
            disabled={true}
          />
        </div>
        <div className="flex justify-between w-full">
          <label htmlFor="invoiceDate">تاریخ فاکتور</label>

          <div className="w-1/2">
            <DatePicker
              value={invoiceIdentity.invoiceCreationDate}
              inputClass="w-full border border-gray-300 text-left px-3 py-1 rounded-md focus:outline-none focus:border-blue-300"
              onChange={(date) =>
                setInvoiceIdentity((current) => ({
                  ...current,
                  invoiceCreationDate: date
                    ? date.convert(gregorian, gregorian_en).format("YYYY-MM-DD")
                    : "",
                }))
              }
            />
          </div>
        </div>

        <div className="flex justify-between w-full">
          <label htmlFor="dueDate">تاریخ پرداخت</label>

          <div className="w-1/2">
            <DatePicker
              value={invoiceIdentity.invoicePaymentDate}
              inputClass="w-full border border-gray-300 text-left px-3 py-1 rounded-md focus:outline-none focus:border-blue-300"
              onChange={(date) =>
                setInvoiceIdentity((current) => ({
                  ...current,
                  invoicePaymentDate: date
                    ? date.convert(gregorian, gregorian_en).format("YYYY-MM-DD")
                    : "",
                }))
              }
            />
          </div>
        </div>
        <div className="flex justify-between w-full">
          <label htmlFor="dueDate">وضعیت فاکتور</label>
          <select
            value={invoiceIdentity.invoiceStatus}
            onChange={(e) =>
              setInvoiceIdentity((current) => ({
                ...current,
                invoiceStatus: e.target.value,
              }))
            }
            name=""
            id="invoicePaymentStatus"
            className="w-1/2  border border-gray-300 text-right px-3 py-1 rounded-md focus:outline-none focus:border-blue-300"
          >
            <option value="paid">پرداخت شده</option>
            <option value="pending">در انتظار پرداخت</option>
            <option value="rejected">رد شده</option>
            <option value="canceled">کنسل شده</option>
          </select>
        </div>
      </form>
    </div>
  );
};

export default InvoiceDetail;
