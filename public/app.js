const API_BASE = '/api';

const taskList = document.getElementById('task-list');
const logOutput = document.getElementById('log');
const addForm = document.getElementById('form-add');
const statusForm = document.getElementById('form-status');
const deleteForm = document.getElementById('form-delete');
const refreshButton = document.getElementById('refresh');

const STATUS_LABEL = {
  todo: 'Belum dikerjakan',
  'in-progress': 'Sedang berjalan',
  done: 'Selesai'
};

function formatJSON(value) {
  return JSON.stringify(value, null, 2);
}

function appendLog({ method, endpoint, status, body, error }) {
  const timestamp = new Date().toLocaleTimeString('id-ID');
  const header = `[${timestamp}] ${method.toUpperCase()} ${endpoint} → Status ${status}`;
  const content = error ? `Error: ${error}` : formatJSON(body);
  logOutput.textContent = `${header}\n${content}\n\n${logOutput.textContent}`.trim();
}

async function request(endpoint, options = {}) {
  const config = {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  };

  if (config.body && typeof config.body !== 'string') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await response.json().catch(() => ({}));

    appendLog({
      method: config.method || 'get',
      endpoint,
      status: response.status,
      body: data
    });

    if (!response.ok) {
      throw new Error(data.message || 'Terjadi kesalahan');
    }

    return data;
  } catch (error) {
    appendLog({
      method: config.method || 'get',
      endpoint,
      status: 'ERR',
      error: error.message
    });
    throw error;
  }
}

function renderEmptyState() {
  taskList.innerHTML = `<p class="muted">Belum ada tugas. Yuk tambah satu!</p>`;
}

function renderTasks(tasks) {
  if (!tasks.length) {
    renderEmptyState();
    return;
  }

  taskList.innerHTML = tasks
    .map(
      (task) => `
        <article class="task">
          <header>
            <strong>${task.title}</strong>
          </header>
          <p>${task.description || '<em>Tidak ada deskripsi</em>'}</p>
          <div class="meta">
            <span class="badge" data-status="${task.status}">${STATUS_LABEL[task.status] || task.status}</span>
          </div>
          <code class="identifier">ID: ${task.id}</code>
        </article>
      `
    )
    .join('');
}

async function loadTasks() {
  try {
    const tasks = await request('/tasks');
    renderTasks(tasks);
  } catch (error) {
    renderEmptyState();
  }
}

addForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(addForm);
  const payload = Object.fromEntries(formData.entries());

  try {
    await request('/tasks', {
      method: 'POST',
      body: payload
    });
    addForm.reset();
    await loadTasks();
  } catch (error) {
    alert(error.message);
  }
});

statusForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(statusForm);
  const payload = Object.fromEntries(formData.entries());

  try {
    await request(`/tasks/${payload.id}/status`, {
      method: 'PATCH',
      body: { status: payload.status }
    });
    statusForm.reset();
    await loadTasks();
  } catch (error) {
    alert(error.message);
  }
});

deleteForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(deleteForm);
  const payload = Object.fromEntries(formData.entries());

  if (!confirm('Yakin ingin menghapus tugas ini?')) {
    return;
  }

  try {
    await request(`/tasks/${payload.id}`, {
      method: 'DELETE'
    });
    deleteForm.reset();
    await loadTasks();
  } catch (error) {
    alert(error.message);
  }
});

refreshButton.addEventListener('click', loadTasks);

loadTasks();
