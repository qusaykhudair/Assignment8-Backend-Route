import mongoose from "mongoose";
export const createBooksCollection = async () => {
  return await mongoose.connection.db.createCollection("books", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["title"],
        properties: {
          title: {
            bsonType: "string",
            minLength: 1
          }
        }
      }
    }
  });
};

export const createAuthorsImplicit = async (data) => {
  return await mongoose.connection.db
    .collection("authors")
    .insertOne({ name: data.name , nationality: data.nationality });
};

export const createLogsCapped = async () => {
  return await mongoose.connection.db.createCollection("logs", {
    capped: true,
    size: 1024 * 1024
  });
};

export const createBooksIndex = async () => {
  return await mongoose.connection.db
    .collection("books")
    .createIndex({ title: 1 });
};