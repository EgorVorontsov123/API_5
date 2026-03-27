const express = require("express");
const app = express();

app.use(express.json());

let contacts = [
  { id: 1, name: "Иван Иванов", phone: "+7-900-111-11-11" },
  { id: 2, name: "Петр Петров", phone: "+7-900-222-22-22" }
];

let nextId = 3;

// GET /contacts — получить все контакты
app.get("/contacts", (req, res) => {
  res.json(contacts);
});

// GET /contacts/:id — получить контакт по id
app.get("/contacts/:id", (req, res) => {
  const id = Number(req.params.id);
  const contact = contacts.find(c => c.id === id);

  if (!contact) {
    return res.status(404).json({ error: "Контакт не найден" });
  }

  res.json(contact);
});

// POST /contacts — создать новый контакт
app.post("/contacts", (req, res) => {
  const { name, phone } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: "Нужно передать name и phone" });
  }

  const newContact = {
    id: nextId++,
    name,
    phone
  };

  contacts.push(newContact);
  res.status(201).json(newContact);
});

// PUT /contacts/:id — полностью обновить контакт
app.put("/contacts/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, phone } = req.body;

  const index = contacts.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Контакт не найден" });
  }

  if (!name || !phone) {
    return res.status(400).json({ error: "Нужно передать name и phone" });
  }

  contacts[index] = { id, name, phone };
  res.json(contacts[index]);
});

// DELETE /contacts/:id — удалить контакт
app.delete("/contacts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = contacts.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Контакт не найден" });
  }

  const deleted = contacts.splice(index, 1);
  res.json(deleted[0]);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});