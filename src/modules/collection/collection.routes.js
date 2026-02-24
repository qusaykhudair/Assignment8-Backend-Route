import express from "express";
const router = express.Router();
import * as controller from "./collection.controller.js";
router.post("/collection/books", controller.createBooksCollection);
router.post("/collection/authors", controller.createAuthorsImplicit);
router.post("/collection/logs/capped", controller.createLogsCapped);
router.post("/collection/books/index", controller.createBooksIndex);

export { router as collectionRoutes };