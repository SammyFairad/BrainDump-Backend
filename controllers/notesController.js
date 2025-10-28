let notes = [
  { id: 1, title: "Welcome!", content: "This is your first BrainDump note." },
];

export const getNotes = (req, res) => {
  res.json(notes);
};

export const addNote = (req, res) => {
  const { title, content } = req.body;
  const newNote = { id: Date.now(), title, content };
  notes.push(newNote);
  res.status(201).json(newNote);
};
