import PostForm from "./PostForm";

export default function CreatePost({ onPostCreated }) {
  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>Create a New Post</h2>
      <PostForm onPostCreated={onPostCreated} />
    </div>
  );
}
