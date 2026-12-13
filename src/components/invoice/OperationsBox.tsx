import { FileCheck, SaveCheck, Trash, Zap } from "lucide-react";

interface OperationsBoxProps {
  onClearItems: () => void;
  onGenerateInvoice: () => Promise<void>;
}

const Operations = ({
  onClearItems,
  onGenerateInvoice,
  invoicesMutation,
}: OperationsBoxProps) => {
  return (
    <div className=" bg-white p-4 rounded-lg shadow">
      <div className="flex items-center mb-3 gap-2">
        <Zap />
        <h3>عملیات</h3>
        {invoicesMutation.isSuccess && <p className="bg-green-200 py-2 px-3 rounded-md">ثبت فاکتور با موفقیت انجام شد</p>}
        {invoicesMutation.isError && <p className="bg-red-200 py-2 px-3 rounded-md">ثبت فاکتور ناموفق بود</p>}
      </div>
      <div className="flex flex-col gap-3">
        <button
          className={`flex justify-center align-center rounded cursor-pointer text-white rounded-md cursor-pointer hover:drop-shadow-md transition-all duration-200 px-5 py-2 gap-2 ${invoicesMutation.isPending ? "bg-gray-600" : "bg-primary-secondary"}`}
          disabled={invoicesMutation.isPending}
          onClick={onGenerateInvoice}
        >
          <FileCheck size={20} />
          <p className="">
            {invoicesMutation.isPending ? "در حال ثبت فاکتور" : "ثبت فاکتور"}
          </p>
        </button>
        <button className="flex justify-center align-center rounded cursor-pointer bg-primary-hover rounded-md cursor-pointer hover:drop-shadow-md transition-all duration-200 px-5 py-2 gap-2">
          <SaveCheck size={20} />
          <p className="">ذخیره پیش‌نویس</p>
        </button>
        <button
          className="flex justify-center align-center rounded cursor-pointer bg-primary-hover rounded-md cursor-pointer hover:drop-shadow-md transition-all duration-200 px-5 py-2 gap-2"
          onClick={onClearItems}
        >
          <Trash size={20} />
          <p className="">پاک کردن فرم</p>
        </button>
      </div>
    </div>
  );
};

export default Operations;
