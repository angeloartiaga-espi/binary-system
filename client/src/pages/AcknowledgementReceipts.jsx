import { useState } from "react";
import { useDispatch } from "react-redux";
import { createAcknowledgementReceipt } from "../features/acknowledgementReceipts/acknowledgementReceiptsSlice";
import AcknowledgementReceiptForm from "../components/acknowledgementReceipts/AcknowledgementReceiptForm";
import AcknowledgementReceiptPreview from "../components/acknowledgementReceipts/AcknowledgementReceiptPreview";
import toast from "react-hot-toast";

const initialReceipt = {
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
};

export default function AcknowledgementReceipts() {
  const dispatch = useDispatch();

  const [receipt, setReceipt] = useState(initialReceipt);
  const [saving, setSaving] = useState(false);

  const handleSave = async (event) => {
    event.preventDefault();

    const descriptions = receipt.paymentFor
      .map((item) => ({
        description: item.description.trim(),
      }))
      .filter((item) => item.description);

    if (descriptions.length === 0) {
      toast.error("Please add at least one payment description.");
      return;
    }

    if (Number(receipt.amount) < 0 || Number(receipt.totalContractPrice) < 0) {
      toast.error("Amounts cannot be negative.");
      return;
    }

    const payload = {
      ...receipt,
      amount: Number(receipt.amount),
      totalContractPrice: Number(receipt.totalContractPrice),
      paymentFor: descriptions,
      witnessOne: receipt.witnessOne.trim() || null,
      witnessTwo: receipt.witnessTwo.trim() || null,
    };

    try {
      setSaving(true);

      await dispatch(createAcknowledgementReceipt(payload)).unwrap();

      toast.success("Acknowledgement receipt saved successfully.");
      setReceipt({
        ...initialReceipt,
        paidDate: new Date().toISOString().slice(0, 10),
        paymentFor: [{ description: "" }],
      });
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Unable to save acknowledgement receipt.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#004369]">
            Acknowledgement Receipts
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Create a receipt and preview the PDF while entering the details.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
          <div>
            <AcknowledgementReceiptForm
              receipt={receipt}
              setReceipt={setReceipt}
              onSave={handleSave}
              saving={saving}
            />
          </div>

          <div className="xl:sticky xl:top-4">
            <AcknowledgementReceiptPreview receipt={receipt} />
          </div>
        </div>
      </div>
    </div>
  );
}
