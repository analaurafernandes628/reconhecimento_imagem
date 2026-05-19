// ============================================================
// DB — localStorage simulation
// ============================================================
const initDB = () => {
    if (!localStorage.getItem('db')) {
        localStorage.setItem('db', JSON.stringify({ users: [], todos: [] }));
    }
};
const getDB = () => JSON.parse(localStorage.getItem('db'));
const saveDB = (db) => localStorage.setItem('db', JSON.stringify(db));

// ============================================================
// Session
// ============================================================
const getCurrentUser = () => JSON.parse(localStorage.getItem('currentUser'));
const setCurrentUser = (user) => localStorage.setItem('currentUser', JSON.stringify(user));
const removeCurrentUser = () => localStorage.removeItem('currentUser');

// ============================================================
// DOM refs
// ============================================================
const screens = {
    login:     document.getElementById('login-screen'),
    register:  document.getElementById('register-screen'),
    dashboard: document.getElementById('dashboard-screen'),
};
const $ = (id) => document.getElementById(id);

// ============================================================
// Navigation
// ============================================================
const showScreen = (name) => {
    Object.values(screens).forEach(s => s.classList.add('hidden'));
    screens[name].classList.remove('hidden');
    clearAllErrors();
};

// ============================================================
// Error helpers
// ============================================================
const clearAllErrors = () => {
    ['login-email-error','login-password-error','login-general-error',
     'register-name-error','register-email-error','register-password-error','register-general-error',
     'todo-title-error']
        .forEach(id => { const el = $(id); if (el) { el.classList.add('hidden'); el.textContent = ''; } });
};
const showError = (id, msg) => {
    const el = $(id);
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
};

// ============================================================
// Auth — Login
// ============================================================
const handleLogin = (e) => {
    e.preventDefault();
    clearAllErrors();

    const email    = $('login-email').value.trim();
    const password = $('login-password').value;
    let valid = true;

    if (!email)    { showError('login-email-error', 'Por favor, insira seu e-mail.'); valid = false; }
    if (!password) { showError('login-password-error', 'Por favor, insira sua senha.'); valid = false; }
    if (!valid) return;

    const db   = getDB();
    const user = db.users.find(u => u.email === email);

    if (!user || user.password !== password) {
        showError('login-general-error', 'E-mail não cadastrado ou senha incorreta.');
        return;
    }

    setCurrentUser({ id: user.id, name: user.name, email: user.email });
    $('login-email').value = '';
    $('login-password').value = '';
    checkAuth();
};

// ============================================================
// Auth — Register
// ============================================================
const handleRegister = (e) => {
    e.preventDefault();
    clearAllErrors();

    const name     = $('register-name').value.trim();
    const email    = $('register-email').value.trim();
    const password = $('register-password').value;
    let valid = true;

    if (!name)             { showError('register-name-error', 'Informe seu nome.'); valid = false; }
    if (!email)            { showError('register-email-error', 'Informe seu e-mail.'); valid = false; }
    if (password.length < 6) { showError('register-password-error', 'A senha precisa ter ao menos 6 caracteres.'); valid = false; }
    if (!valid) return;

    const db = getDB();
    if (db.users.some(u => u.email === email)) {
        showError('register-general-error', 'Este e-mail já está em uso.');
        return;
    }

    const newUser = { id: Date.now().toString(), name, email, password };
    db.users.push(newUser);
    saveDB(db);

    setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email });
    ['register-name','register-email','register-password'].forEach(id => { $(id).value = ''; });
    checkAuth();
};

// ============================================================
// Auth — Logout
// ============================================================
const handleLogout = () => {
    removeCurrentUser();
    checkAuth();
};

// ============================================================
// Check session on load
// ============================================================
const checkAuth = () => {
    const user = getCurrentUser();
    if (user) {
        $('user-greeting').textContent = user.name;
        $('user-avatar').textContent   = user.name.charAt(0).toUpperCase();
        renderTodos();
        showScreen('dashboard');
    } else {
        showScreen('login');
    }
};

// ============================================================
// Todos — helpers
// ============================================================
const TYPE_META = {
    work:     { label: 'Trabalho', cls: 'badge-work' },
    personal: { label: 'Pessoal',  cls: 'badge-personal' },
    study:    { label: 'Estudos',  cls: 'badge-study' },
};

const getUserTodos = (email) => {
    const db = getDB();
    return db.todos.filter(t => t.userId === email);
};

// ============================================================
// Todos — Add
// ============================================================
const handleAddTodo = (e) => {
    e.preventDefault();
    clearAllErrors();

    const title = $('todo-title').value.trim();
    const type  = $('todo-type').value;
    const desc  = $('todo-desc').value.trim();

    if (!title) { showError('todo-title-error', 'O título da tarefa é obrigatório.'); return; }

    const user = getCurrentUser();
    const db   = getDB();

    const todo = {
        id:          Date.now().toString(),
        userId:      user.email,
        title,
        type,
        description: desc,
        done:        false,
    };

    db.todos.push(todo);
    saveDB(db);

    $('todo-title').value = '';
    $('todo-desc').value  = '';
    renderTodos();
};

// ============================================================
// Todos — Toggle done
// ============================================================
const toggleDone = (id) => {
    const db  = getDB();
    const idx = db.todos.findIndex(t => t.id === id);
    if (idx === -1) return;
    db.todos[idx].done = !db.todos[idx].done;
    saveDB(db);
    renderTodos();
};

// ============================================================
// Todos — Render
// ============================================================
const renderTodos = () => {
    const user  = getCurrentUser();
    const todos = getUserTodos(user.email);
    const list  = $('todo-list');
    const empty = $('todo-empty');
    const count = $('todo-count');

    list.innerHTML = '';

    if (todos.length === 0) {
        empty.classList.remove('hidden');
        count.textContent = '0 tarefas';
        return;
    }

    empty.classList.add('hidden');

    // Pending first, done last
    const sorted = [
        ...todos.filter(t => !t.done),
        ...todos.filter(t => t.done),
    ];

    const pending = todos.filter(t => !t.done).length;
    count.textContent = `${pending} pendente${pending !== 1 ? 's' : ''} · ${todos.length} total`;

    sorted.forEach(todo => {
        const meta = TYPE_META[todo.type] || TYPE_META.work;
        const card = document.createElement('div');
        card.className = `task-card glass p-4 rounded-xl flex items-start gap-4 ${todo.done ? 'task-done' : ''}`;
        card.dataset.id = todo.id;

        card.innerHTML = `
            <button
                type="button"
                onclick="toggleDone('${todo.id}')"
                title="${todo.done ? 'Reabrir tarefa' : 'Concluir tarefa'}"
                class="mt-0.5 w-5 h-5 rounded-md border flex-shrink-0 flex items-center justify-center transition-all duration-200
                       ${todo.done
                           ? 'bg-green-500/20 border-green-500/40 text-green-400'
                           : 'border-slate-600 hover:border-blue-400 hover:bg-blue-500/10'
                       }">
                ${todo.done
                    ? '<svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>'
                    : ''
                }
            </button>
            <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                    <p class="task-title text-white font-semibold text-sm truncate">${escapeHtml(todo.title)}</p>
                    <span class="text-xs font-semibold px-2 py-0.5 rounded-full ${meta.cls}">${meta.label}</span>
                </div>
                ${todo.description
                    ? `<p class="text-slate-400 text-xs mt-1 leading-relaxed">${escapeHtml(todo.description)}</p>`
                    : ''
                }
            </div>
        `;

        list.appendChild(card);
    });
};

// ============================================================
// Security — escape HTML
// ============================================================
const escapeHtml = (str) => str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// ============================================================
// Event binding
// ============================================================
const bindEvents = () => {
    $('login-form').addEventListener('submit', handleLogin);
    $('register-form').addEventListener('submit', handleRegister);
    $('todo-form').addEventListener('submit', handleAddTodo);
    $('go-to-register').addEventListener('click', () => showScreen('register'));
    $('go-to-login').addEventListener('click', () => showScreen('login'));
    $('logout-btn').addEventListener('click', handleLogout);
};

// ============================================================
// Boot
// ============================================================
initDB();
bindEvents();
checkAuth();
