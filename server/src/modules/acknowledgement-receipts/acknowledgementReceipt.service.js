import prisma from "../../config/db.js";

function toNumber(value) {
  return value === null || value === undefined ? value : Number(value);
}

function shapeReceipt(receipt) {
  return {
    id: receipt.id,
    transactionType: receipt.transactionType,

    paidBy: receipt.paidBy,
    paidByIDNumber: receipt.paidByIDNumber,

    receivedBy: receipt.receivedBy,
    receivedByIDNumber: receipt.receivedByIDNumber,

    amount: toNumber(receipt.amount),
    totalContractPrice: toNumber(receipt.totalContractPrice),

    paymentFor: (receipt.paymentFor || []).map((item) => ({
      id: item.id,
      description: item.description,
    })),

    paidDate: receipt.paidDate,
    paidLocation: receipt.paidLocation,

    createdAt: receipt.createdAt,
    updatedAt: receipt.updatedAt,
  };
}

function notFoundError() {
  const err = new Error("Acknowledgement receipt not found");
  err.status = 404;
  return err;
}

async function listReceipts({
  page = 1,
  limit = 10,
  search = "",
  transactionType,
}) {
  page = Number(page);
  limit = Number(limit);

  const skip = (page - 1) * limit;

  const where = {
    ...(transactionType ? { transactionType } : {}),

    ...(search
      ? {
          OR: [
            {
              paidBy: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              receivedBy: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              paidByIDNumber: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              receivedByIDNumber: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              paidLocation: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              transactionType: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              paymentFor: {
                some: {
                  description: {
                    contains: search,
                    mode: "insensitive",
                  },
                },
              },
            },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.acknowledgementReceipt.findMany({
      where,
      skip,
      take: limit,
      include: {
        paymentFor: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.acknowledgementReceipt.count({ where }),
  ]);

  return {
    items: items.map(shapeReceipt),
    total,
    page,
    totalPages: Math.ceil(total / limit) || 1,
  };
}

async function getReceiptById(id) {
  const receipt = await prisma.acknowledgementReceipt.findUnique({
    where: { id },
    include: {
      paymentFor: true,
    },
  });

  if (!receipt) throw notFoundError();

  return shapeReceipt(receipt);
}

async function createReceipt(data) {
  const created = await prisma.acknowledgementReceipt.create({
    data: {
      transactionType: data.transactionType,

      paidBy: data.paidBy,
      paidByIDNumber: data.paidByIDNumber,

      receivedBy: data.receivedBy,
      receivedByIDNumber: data.receivedByIDNumber,

      amount: data.amount,
      totalContractPrice: data.totalContractPrice,

      paidDate: new Date(`${data.paidDate}T00:00:00.000Z`),
      paidLocation: data.paidLocation,

      paymentFor: {
        create: data.paymentFor.map((item) => ({
          description: item.description,
        })),
      },
    },
  });

  return getReceiptById(created.id);
}

async function updateReceipt(id, data) {
  const existing = await prisma.acknowledgementReceipt.findUnique({
    where: { id },
  });

  if (!existing) throw notFoundError();

  const updateData = {};

  const fields = [
    "transactionType",
    "paidBy",
    "paidByIDNumber",
    "receivedBy",
    "receivedByIDNumber",
    "amount",
    "totalContractPrice",
    "paidLocation",
  ];

  for (const field of fields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  if (data.paidDate !== undefined) {
    updateData.paidDate = new Date(`${data.paidDate}T00:00:00.000Z`);
  }

  if (data.paymentFor !== undefined) {
    updateData.paymentFor = {
      deleteMany: {},
      create: data.paymentFor.map((item) => ({
        description: item.description,
      })),
    };
  }

  await prisma.acknowledgementReceipt.update({
    where: { id },
    data: updateData,
  });

  return getReceiptById(id);
}

async function deleteReceipt(id) {
  const existing = await prisma.acknowledgementReceipt.findUnique({
    where: { id },
  });

  if (!existing) throw notFoundError();

  await prisma.acknowledgementReceipt.delete({
    where: { id },
  });
}

export {
  listReceipts,
  getReceiptById,
  createReceipt,
  updateReceipt,
  deleteReceipt,
};
