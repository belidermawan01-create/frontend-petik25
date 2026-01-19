import Article from "../../components/Article/Article.jsx";
import posts from "../../posts.json"
import Navbar from "../../components/Navbar/Navbar.jsx";
const Blogs = () => {
    return (
        <div>
            <Navbar />
            <h1>Daftar Article</h1>
            <Article posts={posts}/>
        </div>
    )
}

export default Blogs;