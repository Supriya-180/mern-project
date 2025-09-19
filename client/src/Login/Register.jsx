import { useState } from 'react';
import { register } from '../utils/api';
import { Link } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await register(name, email, password);
      setSuccess('Registration successful! You can now log in.');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div  className="post-form-container">
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>
        <input
          className="w-full px-4 py-2 border rounded bg-white text-black m-3"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Name"
        /><br></br>
        <input
          className="w-full px-4 py-2 border rounded bg-white text-black m-3"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
        /><br></br>
        <input
          className="w-full px-4 py-2 border rounded bg-white text-black m-3"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
        /><br></br>
        <button type="submit">SignUp</button>
        <p>
          login? <Link to="/">Login</Link>
        </p>
        {error && <p style={{color: 'red'}}>{error}</p>}
        {success && <p style={{color: 'green'}}>{success}</p>}
      </form>
    </div>
  );
}
