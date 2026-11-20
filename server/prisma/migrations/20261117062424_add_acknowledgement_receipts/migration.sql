-- CreateTable
CREATE TABLE "AcknowledgementReceipt" (
    "id" UUID NOT NULL,
    "transactionType" TEXT NOT NULL,
    "paidBy" TEXT NOT NULL,
    "paidByIDNumber" TEXT NOT NULL,
    "receivedBy" TEXT NOT NULL,
    "receivedByIDNumber" TEXT NOT NULL,
    "amount" DECIMAL(15,2) NOT NULL,
    "totalContractPrice" DECIMAL(15,2) NOT NULL,
    "paidDate" DATE NOT NULL,
    "paidLocation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AcknowledgementReceipt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReceiptPaymentFor" (
    "id" UUID NOT NULL,
    "acknowledgementReceiptId" UUID NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ReceiptPaymentFor_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AcknowledgementReceipt_paidBy_idx" ON "AcknowledgementReceipt"("paidBy");

-- CreateIndex
CREATE INDEX "AcknowledgementReceipt_receivedBy_idx" ON "AcknowledgementReceipt"("receivedBy");

-- CreateIndex
CREATE INDEX "AcknowledgementReceipt_paidDate_idx" ON "AcknowledgementReceipt"("paidDate");

-- CreateIndex
CREATE INDEX "AcknowledgementReceipt_transactionType_idx" ON "AcknowledgementReceipt"("transactionType");

-- CreateIndex
CREATE INDEX "ReceiptPaymentFor_acknowledgementReceiptId_idx" ON "ReceiptPaymentFor"("acknowledgementReceiptId");

-- AddForeignKey
ALTER TABLE "ReceiptPaymentFor" ADD CONSTRAINT "ReceiptPaymentFor_acknowledgementReceiptId_fkey" FOREIGN KEY ("acknowledgementReceiptId") REFERENCES "AcknowledgementReceipt"("id") ON DELETE CASCADE ON UPDATE CASCADE;
