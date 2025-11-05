const express = require('express');
const cors = require('cors');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

const tasks = [
  {
    id: uuidv4(),
    title: 'Belajar konsep REST API',
    description: 'Pelajari cara kerja endpoint dan metode HTTP.',
    status: 'in-progress'
  },
  {
    id: uuidv4(),
    title: 'Rancang tampilan front-end',
    description: 'Buat halaman yang dapat memanggil API dan menampilkan data.',
    status: 'todo'
  }
];

const STATUS_OPTIONS = ['todo', 'in-progress', 'done'];

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'REST API berjalan dengan baik'
  });
});

app.get('/api/tasks', (_req, res) => {
  res.json(tasks);
});

app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find((item) => item.id === req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Tugas tidak ditemukan' });
  }

  return res.json(task);
});

app.post('/api/tasks', (req, res) => {
  const { title, description, status = 'todo' } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Judul tugas wajib diisi' });
  }

  if (!STATUS_OPTIONS.includes(status)) {
    return res.status(400).json({
      message: `Status tidak valid. Gunakan salah satu dari: ${STATUS_OPTIONS.join(', ')}`
    });
  }

  const task = {
    id: uuidv4(),
    title,
    description: description || '',
    status
  };

  tasks.push(task);
  return res.status(201).json(task);
});

app.put('/api/tasks/:id', (req, res) => {
  const { title, description, status } = req.body;
  const taskIndex = tasks.findIndex((item) => item.id === req.params.id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Tugas tidak ditemukan' });
  }

  if (!title) {
    return res.status(400).json({ message: 'Judul tugas wajib diisi' });
  }

  if (status && !STATUS_OPTIONS.includes(status)) {
    return res.status(400).json({
      message: `Status tidak valid. Gunakan salah satu dari: ${STATUS_OPTIONS.join(', ')}`
    });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title,
    description: description ?? tasks[taskIndex].description,
    status: status ?? tasks[taskIndex].status
  };

  return res.json(tasks[taskIndex]);
});

app.patch('/api/tasks/:id/status', (req, res) => {
  const { status } = req.body;
  const task = tasks.find((item) => item.id === req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Tugas tidak ditemukan' });
  }

  if (!STATUS_OPTIONS.includes(status)) {
    return res.status(400).json({
      message: `Status tidak valid. Gunakan salah satu dari: ${STATUS_OPTIONS.join(', ')}`
    });
  }

  task.status = status;
  return res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex((item) => item.id === req.params.id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: 'Tugas tidak ditemukan' });
  }

  const [removedTask] = tasks.splice(taskIndex, 1);
  return res.json({ message: 'Tugas berhasil dihapus', task: removedTask });
});

app.use('/api', (_req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan' });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
