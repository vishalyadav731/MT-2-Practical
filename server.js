const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = 'mongodb://127.0.0.1:27017/libraryDB';

app.use(express.json());

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    genre: { type: String, required: true, trim: true },
    publishedYear: { type: Number, required: true },
  },
  { collection: 'books' }
);

const Book = mongoose.model('Book', bookSchema);

function isJsonObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

app.post('/books', async (req, res, next) => {
  if (!isJsonObject(req.body)) {
    return res.status(400).json({ error: 'Request body must be a JSON object' });
  }

  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
});

app.get('/books', async (req, res, next) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
});

app.put('/books/:id', async (req, res, next) => {
  if (!isJsonObject(req.body)) {
    return res.status(400).json({ error: 'Request body must be a JSON object' });
  }

  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    return res.status(200).json(book);
  } catch (error) {
    next(error);
  }
});

app.delete('/books/:id', async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    return res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  if (
    error instanceof mongoose.Error.ValidationError ||
    error instanceof mongoose.Error.CastError ||
    error instanceof mongoose.Error.StrictModeError
  ) {
    return res.status(400).json({ error: error.message });
  }

  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ error: 'Invalid JSON request body' });
  }

  console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
});

async function startServer() {
  await mongoose.connect(MONGODB_URI);
  app.listen(PORT, () => {
    console.log(`Library API listening on port ${PORT}`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Failed to connect to MongoDB:', error);
    process.exitCode = 1;
  });
}

module.exports = { app, Book, startServer };
