import React, { useEffect, useState } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const apiUrl = 'http://localhost:5000/users';

  const fetchUsers = async () => {
    setLoading(true);
    const res = await fetch(apiUrl);
    const data = await res.json();
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({ name: '', email: '' });
    fetchUsers();
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'Arial' }}>
      <h2>User List</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul style={{ padding: 0 }}>
          {users.map(user => (
            <li key={user.id} style={{ listStyle: 'none', padding: 6, borderBottom: '1px #ddd solid' }}>
              <strong>{user.name}</strong> &lt;{user.email}&gt;
            </li>
          ))}
        </ul>
      )}
      <h3>Add User</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <button type="submit">Add User</button>
      </form>
    </div>
  );
}

export default App;
