import { useState } from "react";
import BusinessAssociateReceiptForm from "../components/acknowledgementReceipts/BusinessAssociateReceiptForm";
import BusinessAssociateReceiptPreview from "../components/acknowledgementReceipts/BusinessAssociateReceiptPreview";

const createInitialBusinessAssociateReceipt = () => ({
  receiver: "",
  jobTitle: "",

  transactionType: "Commission",
  amount: "",
  currency: "Philippine Currency",

  receivedFrom: "",
  jobTitle2: "",

  transactionReward: "Commission",
  payment: "",
  typeOfPayment: "Down Payment",

  clientFirstName: "",
  clientMiddleName: "",
  clientLastName: "",
  clientSurname: "",

  productType: "",
  lotName: "",
  productLocation: "",

  receivedDate: new Date().toISOString().slice(0, 10),
  officeLocation: "",

  witnessOne: "",
  witnessTwo: "",
});

export default function BusinessAssociateReceipts() {
  const [receipt, setReceipt] = useState(createInitialBusinessAssociateReceipt);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#004369]">
            Business Associate Acknowledgement Receipts
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create and preview commission acknowledgement receipts.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
          <div>
            <BusinessAssociateReceiptForm
              receipt={receipt}
              setReceipt={setReceipt}
            />
          </div>

          <div className="xl:sticky xl:top-4">
            <BusinessAssociateReceiptPreview receipt={receipt} />
          </div>
        </div>
      </div>
    </div>
  );
}
