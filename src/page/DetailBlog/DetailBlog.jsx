import { useParams } from "react-router-dom";
import posts from "../../../posts.json";

const DetailBlog = () => {
  const { id } = useParams();
  const post = posts[id];

  if (!post) return <h2>Data tidak ditemukan</h2>;

  return (
    <div>
      <h1>{post.title}</h1>
      <img src={post.img} width="300" />
      <p>{post.jabatan}</p>
    </div>
  );
};

export default DetailBlog;
