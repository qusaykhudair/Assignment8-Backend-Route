import * as service from "./books.service.js";
export const insertOne = async (req, res) => {
  const result = await service.insertOne(req.body);
  res.status(201).json({ message: "Book inserted", result });
};

export const insertBatch = async (req, res) => {
  const result = await service.insertMany(req.body);
  res.status(201).json({ message: "Books inserted", result });
};

export const insertLog = async (req, res) => {
  const result = await service.insertLog(req.body);
  res.status(201).json({ message: "Log inserted", result });
};

export const updateFuture = async (req, res) => {
  const result = await service.updateFuture();
  res.status(201).json({ message: "Future books updated", result });
};

export const findByTitle = async (req, res) => {
  res.status(201).json(await service.findByTitle(req.query.title));
};

export const findBetweenYears = async (req, res) => {
  res.status(201).json(await service.findBetweenYears(req.query.from, req.query.to));
};

export const findByGenre = async (req, res) => {
  res.status(201).json(await service.findByGenre(req.query.genre));
};

export const skipLimit = async (req, res) => {
  res.status(201).json(await service.skipLimit());
};

export const yearInteger = async (req, res) => {
  res.status(201).json(await service.yearInteger());
};

export const excludeGenres = async (req, res) => {
  res.status(201).json(await service.excludeGenres());
};

export const deleteBeforeYear = async (req, res) => {
  res.status(201).json(await service.deleteBeforeYear(req.query.year));
};

/* Aggregation */

export const aggregate1 = async (req, res) => {
  res.status(201).json(await service.aggregate1());
};

export const aggregate2 = async (req, res) => {
  res.json(await service.aggregate2());
};

export const  aggregate3 = async (req, res) => {
  res.json(await service.aggregate3());
};

export const aggregate4 = async (req, res) => {
  res.json(await service.aggregate4());
};