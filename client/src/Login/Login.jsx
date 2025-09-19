import { useState } from 'react';
import { Link } from 'react-router-dom';
import { login } from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

   const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await login(email, password);
      localStorage.setItem('token', res.data.token);
      navigate('/posts');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
     <div className="border border-transparent shadow-lg rounded-xl p-6 max-w-md mx-auto bg-violet-200">
      <h2 className="text-2xl text-blue-600 pb-4 pr-6 text-center">Login</h2>
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full p-2.5 text-sm text-gray-900 rounded-lg border shadow-md
                      bg-gray-50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500
                      dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
          />
        </div>

        <div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full p-2.5 text-sm text-gray-900 rounded-lg border shadow-md
                      bg-gray-50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500
                      dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-white rounded-lg
                    bg-blue-700 hover:bg-blue-800 shadow-md hover:shadow-lg
                    focus:outline-none focus:ring-4 focus:ring-blue-300
                    dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Login
        </button>

        {error && <p className="text-red-500">{error}</p>}
        <p>
          <Link to="/forgot">Forgot password</Link>
        </p>
        <p>
          First time here? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

