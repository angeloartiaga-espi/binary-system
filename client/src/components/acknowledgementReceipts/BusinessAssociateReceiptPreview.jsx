import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";

import BusinessAssociateReceiptPDF from "./BusinessAssociateReceiptPDF";

export default function BusinessAssociateReceiptPreview({ receipt }) {
  return (
    <div className="space-y-3">
      <PDFDownloadLink
        document={<BusinessAssociateReceiptPDF receipt={receipt} />}
        fileName="Business-Associate-Acknowledgement-Receipt.pdf"
        className="inline-block rounded-lg bg-[#004369] px-4 py-2 text-sm font-semibold text-white"
      >
        {({ loading }) =>
          loading ? "Preparing PDF..." : "Download Business Associate Receipt"
        }
      </PDFDownloadLink>

      <div className="h-212.5 overflow-hidden rounded-lg border bg-white">
        <PDFViewer width="100%" height="100%">
          <BusinessAssociateReceiptPDF receipt={receipt} />
        </PDFViewer>
      </div>
    </div>
  );
}
