import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";
import AcknowledgementReceiptPDF from "./AcknowledgementReceiptPDF";

export default function AcknowledgementReceiptPreview({ receipt }) {
  const fileName = `Acknowledgement-Receipt-${(receipt.paidBy || "New-Receipt")
    .trim()
    .replace(/[^a-z0-9]+/gi, "-")}.pdf`;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-800">
          Live PDF Preview
        </h2>

        <PDFDownloadLink
          document={<AcknowledgementReceiptPDF receipt={receipt} />}
          fileName={fileName}
          className="rounded-lg bg-[#004369] px-4 py-2 text-sm font-medium text-white hover:bg-[#00334f]"
        >
          {({ loading }) => (loading ? "Preparing PDF..." : "Download PDF")}
        </PDFDownloadLink>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-300 bg-gray-100">
        <PDFViewer
          style={{
            width: "100%",
            height: "750px",
            border: "none",
          }}
          showToolbar
        >
          <AcknowledgementReceiptPDF receipt={receipt} />
        </PDFViewer>
      </div>
    </div>
  );
}
