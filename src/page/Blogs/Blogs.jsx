import posts from "../../../posts.json";
import { Link } from "react-router-dom";
import "./Blogs.css"

const Blogs = () => {
  return (
    <div className="blogs-page">
      <h1 className="blogs-title">Daftar Artikel</h1>

      <div className="blogs-grid">
        {posts.map((post, index) => (
          <div className="blog-card" key={index}>
            <h3>{post.title}</h3>
            <Link to={`/blogs/${index}`}>Detail</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
