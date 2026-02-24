import mongoose from "mongoose";
const books = () => mongoose.connection.db.collection("books");
const logs = () => mongoose.connection.db.collection("logs");

export const insertOne = async (data) => {
  return await books().insertOne(data);
};

export const insertMany = async (data) => {
  return await books().insertMany(data);
};

export const insertLog = async (data) => {
  return await logs().insertOne(data);
};

export const updateFuture = async () => {
  return await books().updateOne(
    { title: "Future" },
    { $set: { year: 2022 } }
  );
};

export const findByTitle = async (title) => {
  return await books().find({ title }).toArray();
};

export const findBetweenYears = async (from, to) => {
  return await books()
    .find({ year: { $gte: +from, $lte: +to } })
    .toArray();
};

export const findByGenre = async (genre) => {
  return await books().find({ genres: genre }).toArray();
};

export const skipLimit = async () => {
  return await books()
    .find()
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray();
};

export const yearInteger = async () => {
  return await books().find({ year: { $type: "int" } }).sort({ year: 1 }).toArray();
};

export const excludeGenres = async () => {
  return await books()
    .find({ genres: { $nin: ["Horror", "Science Fiction"] } })
    .toArray();
};

export const deleteBeforeYear = async (year) => {
  return await books().deleteMany({ year: { $lt: +year } });
};

export const aggregate1 = async () => {
  return await books().aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } }
  ]).toArray();
};

export const aggregate2 = async () => {
  return await books().aggregate([
    { $match: { year: { $gt: 2000 } } },
    {
      $project: {
        _id: 0,
        title: 1,
        author: 1,
        year: 1 , 
       genres: 1
      }
    }
  ]).toArray();
};

export const aggregate3 = async () => {
  return await books().aggregate([
    { $unwind: "$genres" }
  ]).toArray();
};

export const aggregate4 = async () => {
  return await books().aggregate([
    {
      $lookup: {
        from: "logs",
        localField: "title",
        foreignField: "message",
        as: "logData"
      }
    }
  ]).toArray();
};