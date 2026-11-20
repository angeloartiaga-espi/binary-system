import express from "express";
import { authGuard, requirePermission } from "../../middleware/authGuard.js";

import {
  createValidation,
  updateValidation,
  listValidation,
} from "./acknowledgementReceipt.validation.js";

import * as controller from "./acknowledgementReceipt.controller.js";

const router = express.Router();

router.use(authGuard, requirePermission("manage_properties"));

router.get("/", listValidation, controller.list);
router.get("/:id", controller.getOne);
router.post("/", createValidation, controller.create);
router.put("/:id", updateValidation, controller.update);
router.delete("/:id", controller.remove);

export default router;
