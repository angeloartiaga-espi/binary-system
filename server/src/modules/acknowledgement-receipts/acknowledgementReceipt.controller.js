import { validationResult } from "express-validator";
import * as receiptService from "./acknowledgementReceipt.service.js";

function checkValidation(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });

    return false;
  }

  return true;
}

async function list(req, res, next) {
  try {
    if (!checkValidation(req, res)) return;

    const { page, limit, search, transactionType } = req.query;

    const result = await receiptService.listReceipts({
      page: page || 1,
      limit: limit || 10,
      search,
      transactionType,
    });

    res.json({
      success: true,
      data: result,
    });
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    const receipt = await receiptService.getReceiptById(req.params.id);

    res.json({
      success: true,
      data: receipt,
    });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    if (!checkValidation(req, res)) return;

    const receipt = await receiptService.createReceipt(req.body);

    res.status(201).json({
      success: true,
      data: receipt,
    });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    if (!checkValidation(req, res)) return;

    const receipt = await receiptService.updateReceipt(req.params.id, req.body);

    res.json({
      success: true,
      data: receipt,
    });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await receiptService.deleteReceipt(req.params.id);

    res.json({
      success: true,
      message: "Acknowledgement receipt deleted",
    });
  } catch (err) {
    next(err);
  }
}

export { list, getOne, create, update, remove };
