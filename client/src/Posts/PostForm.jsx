import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import backArrow from '../assets/back-button.jpeg';
import { createPost } from "../utils/api.js";

export default function PostForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title)
    formData.append("content", content);
    if (image) formData.append("image", image);

    try {
      await createPost(formData);
      navigate("/")
      setTitle('');
      setContent('');
      setImage(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    }
  };

  const homePage = async (e) => {
    navigate("/");
  }

  return (
    <>
      <div>
        <button className="back-button" type="button" onClick={homePage}>
            <img src={backArrow} alt="Back" className="back-icon" />
        </button>
      </div>
      <div className="post-form-container">
        <h2>Create a New Post</h2>
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required />
          <br />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required />
          <br />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])} />
          <button type="submit">Add Post</button>
        </form>
      </div>
    </>
  );
}
