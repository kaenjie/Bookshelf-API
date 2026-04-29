import express from "express";
import {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
} from "./controller.js";

const router = express.Router();

router.post("/books", createBook);
router.get("/books", getBooks);
router.get("/books/:bookId", getBookById);
router.put("/books/:bookId", updateBook);
router.delete("/books/:bookId", deleteBook);

export default router;
