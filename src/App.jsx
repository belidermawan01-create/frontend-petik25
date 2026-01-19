import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './page/Home/Home.jsx';
import Blogs from './page/Blogs/Blogs.jsx';
import DetailBlogs from './page/DetailBlog/DetailBlog.jsx';
import About from './page/About/About.jsx';
import ErrorPage from './components/ErrorPage/ErrorPage.jsx';

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} /> 
      <Route path="/posts" element={<Blogs />} /> 
      <Route path="/posts/detail" element={<DetailBlogs />} /> 
      <Route path="/about" element={<About />} /> 
      <Route path="*" element={<ErrorPage />} /> 
    </Routes>
    </>
  );
};

export default App
