const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books =[];

app.get('/whoami', (req, res) => {
    res.status(200).json({ studentNumber: "2843941" });
});

app.get('/books', (req, res) => {
    res.status(200).json(books);
});

app.get('/books/:id', (req, res) => {
    const bookId = req.params.id;
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json(book);
});

// POST /books
app.post('/books', (req, res) => {
    const { id, title } = req.body;

    // Check required fields
    if (!id || !title) {
        return res.status(400).json({ error: "id and title are required" });
    }

    // Check if book with same id already exists
    const existingBook = books.find(b => b.id === id);
    if (existingBook) {
        return res.status(400).json({ error: "Book with this id already exists" });
    }

    const newBook = {
        id,
        title,
        details: [] // empty details array
    };

    books.push(newBook);

    res.status(201).json(newBook);
});


// PUT /books/:id
app.put('/books/:id', (req, res) => {
    const bookId = req.params.id;
    const { title } = req.body;

    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    if (title) book.title = title;

    res.status(200).json(book);
});

// DELETE /books/:id
app.delete('/books/:id', (req, res) => {
    const bookId = req.params.id;
    const index = books.findIndex(b => b.id === bookId);

    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    books.splice(index, 1);

    res.status(204).send(); // 204 No Content
});

// POST /books/:id/details
app.post('/books/:id/details', (req, res) => {
    const bookId = req.params.id;
    const { id, author, genre, publicationYear } = req.body;

    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    if (!id || !author || !genre || !publicationYear) {
        return res.status(400).json({ error: "id, author, genre, and publicationYear are required" });
    }

    const existingDetail = book.details.find(d => d.id === id);
    if (existingDetail) {
        return res.status(400).json({ error: "Detail with this id already exists" });
    }

    const newDetail = { id, author, genre, publicationYear };
    book.details.push(newDetail);

    res.status(201).json(newDetail);
});

// DELETE /books/:id/details/:detailId
app.delete('/books/:id/details/:detailId', (req, res) => {
    const bookId = req.params.id;
    const detailId = req.params.detailId;

    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    const index = book.details.findIndex(d => d.id === detailId);
    if (index === -1) {
        return res.status(404).json({ error: "Detail not found" });
    }

    book.details.splice(index, 1);

    res.status(204).send(); // 204 No Content
});


// Your routes here

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});