import * as service from "./collection.service.js";


export const createBooksCollection = async (req, res) => {
  try {
    const result = await service.createBooksCollection();
    res.json({ message: "books collection created", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const createAuthorsImplicit = async (req, res) => {
  try {
    const data = req.body; 
    const result = await service.createAuthorsImplicit(data);
    res.json({ message: "author created", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const createLogsCapped = async (req, res) => {
  try {
    const result = await service.createLogsCapped();
    res.json({ message: "logs capped collection created", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const createBooksIndex = async (req, res) => {
  try {
    const result = await service.createBooksIndex();
    res.json({ message: "index created", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};