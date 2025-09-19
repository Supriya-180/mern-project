import axios from 'axios';

const baseURL =
  'http://localhost:3000/';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = (email, password) =>
  api.post('/auth/login', { email, password });

export const register = (name, email, password) =>
  api.post('/auth/register', { name, email, password });

export const fetchProfile = () =>
  api.get('/profile');

export const fetchPosts = (page = 1, limit = 10, sorting, search = '') => {
  const params = new URLSearchParams({
    page,
    limit,
    sorting,
  });
  if (search) {
    params.append('search', search);
  }
  return api.get(`/posts?${params.toString()}`);
}

export const createPost = (formData) => api.post('/posts', formData);

export const deletePost = (id) =>
  api.delete(`/posts/${id}`);

export const getPostById = (id) => {
  return api.get(`/posts/${id}`);
};

export const getComments = (postId) => {
  return api.get(`/comments/${postId}`);
};

export const addComment = (postId, content) => {
   return api.post(
    `/comments/${postId}`,{ content }
  );
}

export const forgotPassword = (email) =>
  axios.post("http://localhost:3000/auth/forgot", { email });


export const resetPassword = (email, password) =>
  api.post("/auth/reset-password", { email, password });

export default api;
