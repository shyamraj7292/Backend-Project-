import { useEffect, useState } from 'react';
import {
  setToken,
  register,
  login,
  fetchMe,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from './api';
import './App.css';

function App() {
  const [mode, setMode] = useState('login');
  const [authToken, setAuthToken] = useState(
    () => localStorage.getItem('token') || ''
  );
  const [user, setUser] = useState(null);
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    status: 'pending',
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authToken) {
      setToken(authToken);
      loadUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showMessage = (text, type = 'info') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const loadUser = async () => {
    try {
      const res = await fetchMe();
      setUser(res.data.user);
      setMode('dashboard');
      await loadTasks();
    } catch (err) {
      showMessage('Session expired. Please log in again.', 'error');
      handleLogout();
    }
  };

  const handleAuthChange = (e) => {
    setAuthForm({ ...authForm, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });
    try {
      const res = await register(authForm);
      const token = res.data.token;
      localStorage.setItem('token', token);
      setAuthToken(token);
      setToken(token);
      setUser(res.data.user);
      setMode('dashboard');
      setAuthForm({ name: '', email: '', password: '' });
      showMessage('Registration successful!', 'success');
      await loadTasks();
    } catch (err) {
      showMessage(
        err.response?.data?.message || 'Registration failed',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });
    try {
      const res = await login({
        email: authForm.email,
        password: authForm.password,
      });
      const token = res.data.token;
      localStorage.setItem('token', token);
      setAuthToken(token);
      setToken(token);
      setUser(res.data.user);
      setMode('dashboard');
      setAuthForm({ name: '', email: '', password: '' });
      showMessage('Login successful!', 'success');
      await loadTasks();
    } catch (err) {
      showMessage(err.response?.data?.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data || []);
    } catch (err) {
      showMessage('Failed to load tasks', 'error');
    }
  };

  const handleTaskChange = (e) => {
    setTaskForm({ ...taskForm, [e.target.name]: e.target.value });
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });
    try {
      await createTask(taskForm);
      setTaskForm({ title: '', description: '', status: 'pending' });
      showMessage('Task created successfully!', 'success');
      await loadTasks();
    } catch (err) {
      showMessage(
        err.response?.data?.message || 'Failed to create task',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (task) => {
    const statusMap = {
      pending: 'in-progress',
      'in-progress': 'done',
      done: 'pending',
    };
    const nextStatus = statusMap[task.status] || 'pending';
    try {
      await updateTask(task._id, { status: nextStatus });
      showMessage('Task status updated!', 'success');
      await loadTasks();
    } catch (err) {
      showMessage('Failed to update task', 'error');
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }
    try {
      await deleteTask(id);
      showMessage('Task deleted successfully!', 'success');
      await loadTasks();
    } catch (err) {
      showMessage(
        err.response?.data?.message ||
          'Delete failed (Admin role required)',
        'error'
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setAuthToken('');
    setToken(null);
    setUser(null);
    setTasks([]);
    setMode('login');
    showMessage('Logged out successfully', 'success');
  };

  const renderAuthForm = () => (
    <div className="auth-container">
      <div className="card">
        <h2>{mode === 'register' ? 'Register' : 'Login'}</h2>
        <form onSubmit={mode === 'register' ? handleRegister : handleLogin}>
          {mode === 'register' && (
            <div>
              <label>Name</label>
              <input
                name="name"
                value={authForm.name}
                onChange={handleAuthChange}
                required
                placeholder="Enter your name"
              />
            </div>
          )}
          <div>
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={authForm.email}
              onChange={handleAuthChange}
              required
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label>Password</label>
            <input
              name="password"
              type="password"
              value={authForm.password}
              onChange={handleAuthChange}
              required
              placeholder="Enter your password (min 6 chars)"
              minLength={6}
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading
              ? 'Processing...'
              : mode === 'register'
              ? 'Register'
              : 'Login'}
          </button>
        </form>
        <button
          onClick={() => setMode(mode === 'register' ? 'login' : 'register')}
          className="btn-secondary"
          style={{ marginTop: '1rem' }}
        >
          {mode === 'register'
            ? 'Already have an account? Login'
            : "Don't have an account? Register"}
        </button>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="dashboard-container">
      <div className="card">
        <div className="dashboard-header">
          <div>
            <h2>Dashboard</h2>
            <p className="user-info">
              Welcome, <strong>{user?.name}</strong> ({user?.role})
            </p>
          </div>
          <button onClick={handleLogout} className="btn-secondary">
            Logout
          </button>
        </div>
      </div>

      <div className="card">
        <h3>Create New Task</h3>
        <form onSubmit={handleCreateTask}>
          <div>
            <label>Title *</label>
            <input
              name="title"
              value={taskForm.title}
              onChange={handleTaskChange}
              required
              placeholder="Enter task title"
            />
          </div>
          <div>
            <label>Description</label>
            <textarea
              name="description"
              value={taskForm.description}
              onChange={handleTaskChange}
              rows="3"
              placeholder="Enter task description"
            />
          </div>
          <div>
            <label>Status</label>
            <select
              name="status"
              value={taskForm.status}
              onChange={handleTaskChange}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Task'}
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Your Tasks ({tasks.length})</h3>
        {tasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Create your first task!</p>
        ) : (
          <div className="tasks-list">
            {tasks.map((task) => (
              <div key={task._id} className="task-item">
                <div className="task-content">
                  <h4>{task.title}</h4>
                  {task.description && <p>{task.description}</p>}
                  <span className={`status-badge status-${task.status}`}>
                    {task.status}
                  </span>
                  <small>
                    Created: {new Date(task.createdAt).toLocaleDateString()}
                  </small>
                </div>
                <div className="task-actions">
                  <button
                    onClick={() => handleToggleStatus(task)}
                    className="btn-secondary btn-sm"
                  >
                    Update Status
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task._id)}
                    className="btn-danger btn-sm"
                  >
                    Delete {user?.role === 'admin' ? '(Admin)' : ''}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="app">
      <header>
        <h1>📋 Role-based Task Management</h1>
        <p className="subtitle">REST API with JWT Authentication & RBAC</p>
      </header>

      {message.text && (
        <div className={`message message-${message.type}`}>
          {message.text}
        </div>
      )}

      {mode === 'dashboard' && user ? renderDashboard() : renderAuthForm()}
    </div>
  );
}

export default App;

