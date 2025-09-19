import React from 'react';
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";
import noImage from '../assets/no-image.jpeg';
import { fetchPosts, deletePost, fetchProfile } from "../utils/api.js";
import LogoutButton from "../Login/Logout.jsx";
import SortSelect from './SortSelect.jsx';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [currentUser, setCurrentUser] = useState(null);
  const [sorting, setSorting] = useState("")
  const limit = 2;
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch ] = useState("");

  useEffect(() => {
    console.log("Debounced value updated", search);
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  const loadPosts = async () => {
    try {
      console.log("Fetching posts with search", debouncedSearch);
      const res = await fetchPosts(currentPage, limit, sorting, debouncedSearch);
      setPosts(res.data.data);
      setTotalPages(res.data.totalPages);
      setCurrentPage(res.data.currentPage);
    } catch (err) {
      console.error("Error fetching posts!", err);
    }
  };

  useEffect(() => {
    loadPosts();
  }, [currentPage, sorting, debouncedSearch]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    async function load() {
      const profile = await fetchProfile();
      setCurrentUser(profile.data.user);
    }
    load();
  }, []);


  const handleSortChange = (value) => {
    setSorting(value);
    setCurrentPage(1);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await deletePost(id);
    setPosts(posts.filter(p => p._id !== id));
  };

  return (
    <><div>
      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-md mx-auto px-4 py-2 border border-gray-300 rounded"
      />
      <div style={{ textAlign: "center", margin: "20px" }}>
        <Link
          to="/create"
          style={{
            padding: "8px 16px",
            background: "#1976d2",
            color: "#fff",
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          Create Post
        </Link>
      </div>
      <div style={{ textAlign: 'center', margin: '20px' }}>
        <SortSelect selectedSort={sorting} onChangeSort={handleSortChange} />
      </div>
      <h3><LogoutButton/></h3>
      <h2 style={{ textAlign: "center" }}>All Posts</h2>
      {posts.map((post) => (
      <div
        key={post._id}
        style={{
          border: "2px solid #bbb",
          borderRadius: "12px",
          backgroundColor: "#f9f9f9",
          margin: "40px auto",
          padding: "20px",
          maxWidth: "300px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
        }}
      >
        <img
          src={
            post.image
              ? `http://localhost:3000/uploads/${post.image}`
              : noImage
          }
          alt={post.title || "No image available"}
          style={{ maxWidth: "200px" }}
        />
        <h3>{post.title}</h3>
        <p>{post.content}</p>
        <small>{new Date(post.date).toLocaleString()}</small>
        <small>by {post.user?.email}</small>
        <button
          style={{ marginLeft: 10 }}
          onClick={() => navigate(`/post/${post._id}`)}
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-Red-700"
        >
          Post in detail
        </button>


          {currentUser && currentUser.id === post.user?._id && (
            <button
              style={{marginLeft:10}}
              onClick={() => handleDelete(post._id)}
            >
              Delete
            </button>
          )}
      </div>
    ))}
    </div>
    <div className="flex gap-2 mt-4">
      {[...Array(totalPages).keys()].map((_, index) => (
        <button
          key={index}
          onClick={() => handlePageChange(index + 1)}
          className={`px-4 py-2 border rounded ${
            currentPage === index + 1 ? 'bg-blue-500 text-white' : ''
          }`}
        >
          {index + 1}
        </button>
      ))}
    </div></>
  );
}

export default Posts;
