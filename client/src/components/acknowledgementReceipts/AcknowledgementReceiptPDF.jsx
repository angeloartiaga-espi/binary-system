import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    paddingTop: 42,
    paddingBottom: 45,
    paddingHorizontal: 65,
    fontFamily: "Times-Roman",
    fontSize: 11,
    color: "#222222",
    lineHeight: 1.45,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 12,
  },

  logo: {
    width: 105,
    height: 65,
    objectFit: "contain",
  },

  title: {
    fontFamily: "Times-Bold",
    fontSize: 16,
    textAlign: "center",
    marginTop: 25,
    marginBottom: 48,
  },

  paragraph: {
    textAlign: "justify",
    lineHeight: 1.55,
    fontSize: 11,
  },

  bold: {
    fontFamily: "Times-Bold",
  },

  paymentList: {
    marginTop: 13,
    marginLeft: 15,
    marginBottom: 5,
  },

  paymentItem: {
    flexDirection: "row",
    marginBottom: 3,
  },

  bullet: {
    width: 14,
  },

  paymentDescription: {
    flex: 1,
  },

  paidDateContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-end",
    marginTop: 65,
    marginBottom: 48,
  },

  paidLabel: {
    fontFamily: "Times-Bold",
  },

  paidDate: {
    textDecoration: "underline",
    marginLeft: 4,
  },

  paidLocation: {
    textDecoration: "underline",
    marginLeft: 4,
  },

  receivedSection: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  receivedLabel: {
    width: 105,
    fontFamily: "Times-BoldItalic",
    fontSize: 11,
  },

  receivedSignature: {
    flex: 1,
    alignItems: "center",
  },

  signatureLine: {
    width: "100%",
    borderBottomWidth: 0.8,
    borderBottomColor: "#222222",
    minHeight: 24,
  },

  receivedName: {
    fontFamily: "Times-Bold",
    textAlign: "center",
    marginTop: 3,
    fontSize: 10,
  },

  idNumber: {
    textAlign: "center",
    fontSize: 9,
  },

  witnessesSection: {
    marginTop: 95,
  },

  witnessesTitle: {
    fontFamily: "Times-Bold",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 65,
  },

  witnessesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 35,
  },

  witness: {
    flex: 1,
    alignItems: "center",
  },

  witnessLine: {
    width: "100%",
    borderBottomWidth: 0.8,
    borderBottomColor: "#222222",
    minHeight: 25,
  },

  witnessName: {
    textAlign: "center",
    fontFamily: "Times-Bold",
    fontSize: 10,
    marginTop: 4,
  },

  conformedSection: {
    marginTop: 55,
  },

  conformedRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  paidAt: {
    marginLeft: 5,
    marginRight: 5,
  },
});

const ones = [
  "Zero",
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

function underThousand(number) {
  let result = "";

  if (number >= 100) {
    result += `${ones[Math.floor(number / 100)]} Hundred`;
    number %= 100;

    if (number) result += " ";
  }

  if (number >= 20) {
    result += tens[Math.floor(number / 10)];
    number %= 10;

    if (number) result += `-${ones[number]}`;
  } else if (number > 0) {
    result += ones[number];
  }

  return result;
}

function numberToWords(number) {
  if (!Number.isFinite(number) || number < 0) return "";
  if (number === 0) return "Zero";

  const units = [
    { value: 1_000_000_000, label: "Billion" },
    { value: 1_000_000, label: "Million" },
    { value: 1_000, label: "Thousand" },
    { value: 1, label: "" },
  ];

  let remaining = Math.floor(number);
  const parts = [];

  for (const unit of units) {
    if (remaining >= unit.value) {
      const chunk = Math.floor(remaining / unit.value);
      remaining %= unit.value;

      parts.push(
        `${underThousand(chunk)}${unit.label ? ` ${unit.label}` : ""}`,
      );
    }
  }

  return parts.join(" ");
}

function amountInWords(value) {
  const amount = Number(value || 0);

  if (!Number.isFinite(amount) || amount < 0) return "";

  const pesos = Math.floor(amount);
  const centavos = Math.round((amount - pesos) * 100);

  return `${numberToWords(pesos)} Pesos${
    centavos ? ` and ${numberToWords(centavos)} Centavos` : ""
  } Only`;
}

function formatMoney(value) {
  const amount = Number(value || 0);

  return `PHP ${amount.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(value) {
  if (!value) return "";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function AcknowledgementReceiptPDF({ receipt = {} }) {
  const paymentItems = Array.isArray(receipt.paymentFor)
    ? receipt.paymentFor
        .map((item) => (typeof item === "string" ? item : item?.description))
        .filter(Boolean)
    : [];

  const amount = Number(receipt.amount || 0);
  const contractPrice = Number(receipt.totalContractPrice || 0);

  return (
    <Document
      title={`Acknowledgement Receipt - ${receipt.paidBy || "New Receipt"}`}
    >
      <Page size="A4" style={styles.page} wrap>
        {/* RECEIPT TITLE */}
        <Text style={styles.title}>ACKNOWLEDGEMENT RECEIPT</Text>

        {/* MAIN RECEIPT PARAGRAPH */}
        <Text style={styles.paragraph}>
          I,{" "}
          <Text style={styles.bold}>
            {receipt.paidBy || "________________________"}
          </Text>
          , of legal age, PAID to{" "}
          <Text style={styles.bold}>
            {receipt.receivedBy || "________________________"}
          </Text>{" "}
          the amount of{" "}
          <Text style={styles.bold}>{amountInWords(amount).toUpperCase()}</Text>{" "}
          ({formatMoney(amount)}) as{" "}
          <Text style={styles.bold}>
            {(receipt.transactionType || "PAYMENT").toUpperCase()}
          </Text>{" "}
          payment toward the total contract price of{" "}
          <Text style={styles.bold}>
            {amountInWords(contractPrice).toUpperCase()}
          </Text>{" "}
          ({formatMoney(contractPrice)}), Philippine Currency, as payment for
          the following:
        </Text>

        {/* PAYMENT DESCRIPTIONS */}
        <View style={styles.paymentList}>
          {paymentItems.length > 0 ? (
            paymentItems.map((item, index) => (
              <View style={styles.paymentItem} key={index} wrap={false}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.paymentDescription}>{item}</Text>
              </View>
            ))
          ) : (
            <View style={styles.paymentItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.paymentDescription}>
                ______________________________
              </Text>
            </View>
          )}
        </View>

        {/* PAID DATE AND LOCATION */}
        <View style={styles.paidDateContainer}>
          <Text style={styles.paidLabel}>PAID this</Text>

          <Text style={styles.paidDate}>
            {formatDate(receipt.paidDate) || "________________"}
          </Text>

          <Text style={styles.paidAt}>at</Text>

          <Text style={styles.paidLocation}>
            {receipt.paidLocation || "________________________"}
          </Text>
          <Text>.</Text>
        </View>

        {/* RECEIVED BY */}
        <View style={styles.receivedSection} wrap={false}>
          <Text style={styles.receivedLabel}>Received by:</Text>

          <View style={styles.receivedSignature}>
            <View style={styles.signatureLine} />

            <Text style={styles.receivedName}>{receipt.receivedBy || ""}</Text>

            <Text style={styles.idNumber}>
              {receipt.receivedByIDNumber || ""}
            </Text>
          </View>
        </View>

        {/* CONFORMED BY */}
        <View style={styles.conformedSection} wrap={false}>
          <View style={styles.conformedRow}>
            <Text style={styles.receivedLabel}>Conformed by:</Text>

            <View style={styles.receivedSignature}>
              <View style={styles.signatureLine} />

              <Text style={styles.receivedName}>{receipt.paidBy || ""}</Text>

              <Text style={styles.idNumber}>
                {receipt.paidByIDNumber || ""}
              </Text>
            </View>
          </View>
        </View>

        {/* WITNESSES */}
        <View style={styles.witnessesSection} wrap={false}>
          <Text style={styles.witnessesTitle}>SIGNED IN THE PRESENCE OF:</Text>

          <View style={styles.witnessesRow}>
            <View style={styles.witness}>
              <View style={styles.witnessLine} />

              <Text style={styles.witnessName}>{receipt.witnessOne || ""}</Text>
            </View>

            <View style={styles.witness}>
              <View style={styles.witnessLine} />

              <Text style={styles.witnessName}>{receipt.witnessTwo || ""}</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
