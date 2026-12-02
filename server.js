const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// In-memory storage for notes
let notes = [
  {
    id: 1,
    title: 'First Note',
    content: 'Getting started with Express CRUD API',
  },
];
let nextId = 2;

// Health / Root route
app.get('/', (req, res) => {
  res.json({ message: 'Notes API is running' });
});

// CREATE a new note
app.post('/notes', (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      error: 'Both "title" and "content" are required.',
    });
  }

  const newNote = {
    id: nextId++,
    title: String(title).trim(),
    content: String(content).trim(),
  };

  notes.push(newNote);
  return res.status(201).json(newNote);
});

// READ all notes
app.get('/notes', (req, res) => {
  return res.status(200).json(notes);
});

// READ a single note by ID
app.get('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  return res.status(200).json(note);
});

// UPDATE a note by ID
app.put('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const { title, content } = req.body;
  if (title !== undefined) note.title = String(title).trim();
  if (content !== undefined) note.content = String(content).trim();

  return res.status(200).json(note);
});

// DELETE a note by ID
app.delete('/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const deletedNote = notes.splice(index, 1)[0];
  return res.status(200).json({
    message: 'Note deleted successfully',
    deleted: deletedNote,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
