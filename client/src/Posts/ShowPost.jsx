import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import noImage from "../assets/no-image.jpeg";
import { getPostById, getComments, addComment } from "../utils/api.js";

export default function ShowPost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await getPostById(id);
        setPost(res.data.data);
      } catch (err) {
        setError("Unable to load post");
        console.error(err);
      }
    };

    const fetchComments = async () => {
      try {
        const res = await getComments(id);
        setComments(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPost();
    fetchComments();
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      await addComment(id, newComment);
      setNewComment("");
      const res = await getComments(id);
      setComments(res.data.data);
    } catch (err) {
      console.error(err);
      // setError("Failed to add comment");
    }
  };

  if (error) return <p>{error}</p>;
  if (!post) return <p>Loading...</p>;

  return (
    <div className="absolute top-10 left-10 max-w-xl mx-auto p-4 bg-white rounded-lg shadow-md">
      <img
        src={
          post.image
            ? `http://localhost:3000/uploads/${post.image}`
            : noImage
        }
        alt={post.title}
        className="w-full max-w-md mx-auto rounded-md object-cover"
      />
      <h2>{post.title}</h2>
      <p className="mt-2 text-gray-600">{post.content}</p>
      <small className="block mt-4 text-sm text-gray-500">
        {new Date(post.date).toLocaleString()}
      </small>
      <small className="block text-sm text-gray-400">
        {post.user?.email || "no user found for this post"}
      </small>

      <h3 className="mt-6 text-lg font-semibold">Comments</h3>
      <ul className="mt-2 space-y-2">
        {comments.map((comment) => (
          <li key={comment._id} className="border-b pb-2">
            <strong>{comment.user?.email || "Anonymous"}:</strong> {comment.content}
            <div className="text-xs text-gray-400">
              {new Date(comment.createdAt).toLocaleString()}
            </div>
          </li>
        ))}
      </ul>

      {/* Add Comment Form */}
      <form onSubmit={handleAddComment}>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="w-full p-2 border rounded-md"
          placeholder="Comment..."
        />
        <button
          type="submit"
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add Comment
        </button>
      </form>
    </div>
  );
}
