import { body, query } from "express-validator";

const createValidation = [
  body("transactionType")
    .trim()
    .notEmpty()
    .withMessage("Transaction type is required"),

  body("paidBy").trim().notEmpty().withMessage("Paid by is required"),

  body("paidByIDNumber")
    .trim()
    .notEmpty()
    .withMessage("Paid by ID number is required"),

  body("receivedBy").trim().notEmpty().withMessage("Received by is required"),

  body("receivedByIDNumber")
    .trim()
    .notEmpty()
    .withMessage("Received by ID number is required"),

  body("amount")
    .notEmpty()
    .withMessage("Amount is required")
    .isFloat({ min: 0.01 })
    .withMessage("Amount must be greater than zero")
    .toFloat(),

  body("totalContractPrice")
    .notEmpty()
    .withMessage("Total contract price is required")
    .isFloat({ min: 0 })
    .withMessage("Invalid total contract price")
    .toFloat(),

  body("paymentFor")
    .isArray({ min: 1 })
    .withMessage("At least one payment description is required"),

  body("paymentFor.*.description")
    .trim()
    .notEmpty()
    .withMessage("Payment description cannot be empty"),

  body("paidDate")
    .notEmpty()
    .withMessage("Payment date is required")
    .isISO8601()
    .withMessage("Invalid payment date"),

  body("paidLocation")
    .trim()
    .notEmpty()
    .withMessage("Payment location is required"),
];

const updateValidation = [
  body("transactionType").optional().trim().notEmpty(),

  body("paidBy").optional().trim().notEmpty(),
  body("paidByIDNumber").optional().trim().notEmpty(),

  body("receivedBy").optional().trim().notEmpty(),
  body("receivedByIDNumber").optional().trim().notEmpty(),

  body("amount").optional().isFloat({ min: 0.01 }).toFloat(),

  body("totalContractPrice").optional().isFloat({ min: 0 }).toFloat(),

  body("paymentFor").optional().isArray({ min: 1 }),

  body("paymentFor.*.description").optional().trim().notEmpty(),

  body("paidDate").optional().isISO8601(),

  body("paidLocation").optional().trim().notEmpty(),
];

const listValidation = [
  query("page").optional().isInt({ min: 1 }).toInt(),

  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),

  query("transactionType").optional().trim(),

  query("search").optional().trim(),
];

export { createValidation, updateValidation, listValidation };
