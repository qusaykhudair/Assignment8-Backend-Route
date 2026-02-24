import express from "express";
const router = express.Router();
import * as controller from "./books.controller.js";

router.post("/books", controller.insertOne);
router.post("/books/batch", controller.insertBatch);
router.post("/logs", controller.insertLog);

router.patch("/books/Future", controller.updateFuture);

router.get("/books/title", controller.findByTitle);
router.get("/books/year", controller.findBetweenYears);
router.get("/books/genre", controller.findByGenre);
router.get("/books/skip-limit", controller.skipLimit);
router.get("/books/year-integer", controller.yearInteger);
router.get("/books/exclude-genres", controller.excludeGenres);
router.delete("/books/before-year", controller.deleteBeforeYear);

router.get("/books/aggregate1", controller.aggregate1);
router.get("/books/aggregate2", controller.aggregate2);
router.get("/books/aggregate3", controller.aggregate3);
router.get("/books/aggregate4", controller.aggregate4);

export { router as booksRoutes };