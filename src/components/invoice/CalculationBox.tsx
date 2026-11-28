import { Calculator } from "lucide-react";
import {
  calculateTotalPrice,
  calculateSubTotal,
  calculateTotalDiscount,
} from "@/components/invoice/utils/pricesCalculations";

const Calculation = ({ items }) => {
  const invoiceFinalTotal = items.reduce(
    (sum, item) => sum + calculateTotalPrice(item),
    0,
  );
  const invoiceTotal = items.reduce((sum, item) => sum + calculateSubTotal(item), 0);
  const invoiceDiscount = items.reduce(
    (sum, item) => sum + calculateTotalDiscount(item),
    0,
  );

  return (
    <div className=" bg-white p-4 rounded-lg shadow">
      <div className="flex items-center gap-2 mb-3">
        <Calculator />
        <h3>جمع کل</h3>
      </div>
      <div>
        <div className="flex justify-between border-b-1 border-solid border-gray-100 p-2">
          <p className="font-medium">جمع مبلغ</p>
          <p>{(invoiceTotal).toLocaleString("fa-IR")} تومان</p>
        </div>
        <div className="flex justify-between border-b-1 border-solid border-gray-100 p-2">
          <p className="font-medium">مجموع تخفیف</p>
          <p>{(invoiceDiscount > invoiceTotal ? invoiceTotal : invoiceDiscount).toLocaleString("fa-IR")} تومان</p>
        </div>
        {/* <div className="flex justify-between border-b-1 border-solid border-gray-100 p-2">
          <p className="font-medium">مالیات (%)</p>
          <p>0 تومان</p>
        </div> */}
        <div className="flex justify-between bg-primary-hover border-b-1 border-solid border-gray-100 p-2">
          <p className="text-primary font-extrabold text-[18px]">مبلغ نهایی</p>
          <p className="text-primary font-extrabold text-[18px]">{(invoiceDiscount > invoiceTotal ? 0 : invoiceFinalTotal).toLocaleString("fa-IR")} تومان</p>
        </div>
      </div>
    </div>
  );
};

export default Calculation;
