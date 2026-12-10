import express from "express";
import {
  createNotes,
  deleteNotes,
  getALlNotes,
  getNoteById,
  updateNotes,
} from "../controllers/notesControllers.js";

const router = express.Router();

router.get("/", getALlNotes);
router.post("/", createNotes);
router.put("/:id", updateNotes);
router.delete("/:id", deleteNotes);
router.get("/:id", getNoteById);

export default router;
