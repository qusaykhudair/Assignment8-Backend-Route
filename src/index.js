import express from "express";
import connectDB from "./DB/connection.js";
import {collectionRoutes} from "./modules/collection/collection.routes.js";
import {booksRoutes} from "./modules/books/books.routes.js";
const app = express();
app.use(express.json());

await connectDB();

app.use(collectionRoutes);
app.use(booksRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});