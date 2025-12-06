import { useState, useEffect } from 'react';
import { api } from '../services/api';
import '../style/UsersView.css';

const UsersView = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="users-view">
        <h2 className="view-title">Users</h2>
        <div className="loading">Cargando usuarios...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="users-view">
        <h2 className="view-title">Users</h2>
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="users-view">
      <h2 className="view-title">Users</h2>
      <div className="users-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-avatar-container">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="user-avatar"
                />
              ) : (
                <div className="user-avatar-placeholder">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
              )}
            </div>
            <div className="user-info">
              <h3 className="user-name">{user.name}</h3>
              <p className="user-email">{user.email}</p>
              {user.role && <p className="user-role">{user.role}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersView;

