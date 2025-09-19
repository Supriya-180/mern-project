import { Navigate } from 'react-router-dom';

export default function PublicRoute({ children }) {
  const token = localStorage.getItem('token');
  // If logged in, redirect to posts
  return token ? <Navigate to="/posts" replace /> : children;
}
