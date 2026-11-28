import { useState } from "react";
import AcknowledgementReceiptForm from "../components/acknowledgementReceipts/AcknowledgementReceiptForm";
import AcknowledgementReceiptPreview from "../components/acknowledgementReceipts/AcknowledgementReceiptPreview";

const createInitialReceipt = () => ({
  transactionType: "",
  paidBy: "",
  paidByIDNumber: "",
  receivedBy: "",
  receivedByIDNumber: "",
  amount: "",
  totalContractPrice: "",
  paymentFor: [{ description: "" }],
  paidDate: new Date().toISOString().slice(0, 10),
  paidLocation: "",
  witnessOne: "",
  witnessTwo: "",
});

export default function AcknowledgementReceipts() {
  const [receipt, setReceipt] = useState(createInitialReceipt);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#004369]">
            Acknowledgement Receipts
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create an acknowledgement receipt and preview the PDF while entering
            the details. Download the PDF when it is ready.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
          {/* Receipt Form */}
          <div>
            <AcknowledgementReceiptForm
              receipt={receipt}
              setReceipt={setReceipt}
            />
          </div>

          {/* Live PDF Preview */}
          <div className="xl:sticky xl:top-4">
            <AcknowledgementReceiptPreview receipt={receipt} />
          </div>
        </div>
      </div>
    </div>
  );
}
