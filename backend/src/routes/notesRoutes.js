import express from "express";
import {
  createNotes,
  deleteNotes,
  getALlNotes,
  updateNotes,
} from "../controllers/notesControllers.js";

const router = express.Router();

router.get("/", getALlNotes);
router.post("/", createNotes);
router.put("/:id", updateNotes);
router.delete("/:id", deleteNotes);

export default router;
