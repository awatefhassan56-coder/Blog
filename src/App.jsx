import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Blog from "./pages/Blog";
import PostDetails from "./pages/PostDetails";
import NotFound from "./pages/NotFound";


export default function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<PostDetails />} />
      <Route path="*" element={<NotFound />} />


      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
