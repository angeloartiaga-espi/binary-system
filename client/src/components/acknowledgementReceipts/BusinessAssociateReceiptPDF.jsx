import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

// Convert numbers into words
const ones = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];

const tens = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
];

function numberToWords(number) {
  if (number === 0) return "Zero";

  if (number < 20) return ones[number];

  if (number < 100) {
    return (
      tens[Math.floor(number / 10)] +
      (number % 10 ? " " + ones[number % 10] : "")
    );
  }

  if (number < 1000) {
    return (
      ones[Math.floor(number / 100)] +
      " Hundred" +
      (number % 100 ? " " + numberToWords(number % 100) : "")
    );
  }

  const scales = [
    { value: 1000000, label: "Million" },
    { value: 1000, label: "Thousand" },
  ];

  for (const scale of scales) {
    if (number >= scale.value) {
      const whole = Math.floor(number / scale.value);
      const remainder = number % scale.value;

      return (
        numberToWords(whole) +
        " " +
        scale.label +
        (remainder ? " " + numberToWords(remainder) : "")
      );
    }
  }

  return String(number);
}

function amountInWords(value) {
  const amount = Number(value || 0);

  if (!Number.isFinite(amount) || amount < 0) return "";

  const pesos = Math.floor(amount);
  const centavos = Math.round((amount - pesos) * 100);

  return (
    numberToWords(pesos) +
    " Pesos" +
    (centavos ? " and " + numberToWords(centavos) + " Centavos" : "") +
    " Only"
  );
}

function formatAmount(value) {
  return Number(value || 0).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatDate(value) {
  if (!value) return "";

  const date = new Date(value + "T00:00:00");

  if (Number.isNaN(date.getTime())) return value;

  return date
    .toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    .toUpperCase();
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 65,
    paddingBottom: 65,
    paddingHorizontal: 75,
    fontFamily: "Times-Roman",
    fontSize: 11,
    color: "#000000",
    lineHeight: 1.35,
  },

  title: {
    textAlign: "center",
    fontFamily: "Times-Bold",
    fontSize: 14,
    marginBottom: 42,
  },

  paragraph: {
    textAlign: "justify",
    lineHeight: 1.35,
    marginBottom: 22,
  },

  bold: {
    fontFamily: "Times-Bold",
  },

  dateParagraph: {
    textAlign: "center",
    marginBottom: 12,
    lineHeight: 1.4,
  },

  sectionLabel: {
    fontFamily: "Times-BoldItalic",
    marginBottom: 25,
  },

  signatureSection: {
    marginTop: 2,
    alignItems: "center",
  },

  signatureName: {
    fontFamily: "Times-Bold",
    textAlign: "center",
    textDecoration: "underline",
    textTransform: "uppercase",
  },

  signatureTitle: {
    fontFamily: "Times-Italic",
    fontSize: 10,
    textAlign: "center",
    marginTop: 2,
    textTransform: "uppercase",
  },

  conformedSection: {
    marginTop: 35,
  },

  witnessSection: {
    marginTop: 105,
  },

  witnessHeading: {
    fontFamily: "Times-Bold",
    textAlign: "center",
    marginBottom: 55,
  },

  witnessRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 25,
  },

  witnessItem: {
    width: "40%",
    alignItems: "center",
  },

  witnessLine: {
    width: "100%",
    borderBottomWidth: 0.8,
    borderBottomColor: "#000000",
    marginBottom: 5,
  },
});

export default function BusinessAssociateReceiptPDF({ receipt = {} }) {
  const clientFullName = [
    receipt.clientFirstName,
    receipt.clientMiddleName,
    receipt.clientLastName,
  ]
    .filter(Boolean)
    .join(" ")
    .toUpperCase();

  const amountWords = amountInWords(receipt.amount);

  const currency = receipt.currency || "Philippine Currency";

  const transactionType = (
    receipt.transactionType || "COMMISSION"
  ).toUpperCase();

  const reward = (receipt.transactionReward || "COMMISSION").toUpperCase();

  const paymentType = (receipt.typeOfPayment || "DOWN PAYMENT").toUpperCase();

  const productType = (receipt.productType || "").toUpperCase();
  const lotName = (receipt.lotName || "").toUpperCase();

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>ACKNOWLEDGEMENT RECEIPT</Text>

        <Text style={styles.paragraph}>
          I,{" "}
          <Text style={styles.bold}>
            {(receipt.receiver || "").toUpperCase()}
          </Text>
          , of legal age, RECEIVED the amount of{" "}
          <Text style={styles.bold}>
            {amountWords.toUpperCase()} (₱{formatAmount(receipt.amount)})
          </Text>{" "}
          {currency} from{" "}
          <Text style={styles.bold}>
            {(receipt.receivedFrom || "").toUpperCase()}
          </Text>
          , as my <Text style={styles.bold}>{reward}</Text> reward for the{" "}
          <Text style={styles.bold}>
            ₱{formatAmount(receipt.payment)} {paymentType}
          </Text>{" "}
          of <Text style={styles.bold}>{clientFullName}</Text>
          {receipt.clientSurname && (
            <>
              {" "}
              CLIENT SURNAME{" "}
              <Text style={styles.bold}>
                {receipt.clientSurname.toUpperCase()}
              </Text>
            </>
          )}{" "}
          who purchased the <Text style={styles.bold}>{productType}</Text> in{" "}
          <Text style={styles.bold}>{lotName}</Text>
          {receipt.productLocation && (
            <>
              , located at{" "}
              <Text style={styles.bold}>
                {receipt.productLocation.toUpperCase()}
              </Text>
            </>
          )}
          .
        </Text>

        <Text style={styles.paragraph}>
          TYPE OF TRANSACTION:{" "}
          <Text style={styles.bold}>{transactionType}</Text>.
        </Text>

        {receipt.receivedDate && (
          <Text style={styles.dateParagraph}>
            Received this{" "}
            <Text style={styles.bold}>{formatDate(receipt.receivedDate)}</Text>
            {receipt.officeLocation && (
              <>
                {" "}
                at{" "}
                <Text style={styles.bold}>
                  {receipt.officeLocation.toUpperCase()}
                </Text>
              </>
            )}
            .
          </Text>
        )}

        {/* RECEIVED BY */}
        <Text style={styles.sectionLabel}>Received by:</Text>

        <View style={styles.signatureSection} wrap={false}>
          <Text style={styles.signatureName}>{receipt.receiver || ""}</Text>

          <Text style={styles.signatureTitle}>{receipt.jobTitle || ""}</Text>
        </View>

        {/* CONFORMED BY */}
        <View style={styles.conformedSection} wrap={false}>
          <Text style={styles.sectionLabel}>Conformed by:</Text>

          <View style={styles.signatureSection}>
            <Text style={styles.signatureName}>
              {receipt.receivedFrom || ""}
            </Text>

            <Text style={styles.signatureTitle}>{receipt.jobTitle2 || ""}</Text>
          </View>
        </View>

        {/* WITNESSES */}
        <View style={styles.witnessSection} wrap={false}>
          <Text style={styles.witnessHeading}>SIGNED IN THE PRESENCE OF:</Text>

          <View style={styles.witnessRow}>
            <View style={styles.witnessItem}>
              <View style={styles.witnessLine} />
              <Text>{receipt.witnessOne || ""}</Text>
            </View>

            <View style={styles.witnessItem}>
              <View style={styles.witnessLine} />
              <Text>{receipt.witnessTwo || ""}</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
