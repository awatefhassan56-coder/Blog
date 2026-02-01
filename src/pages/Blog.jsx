import { useState } from "react";
import { Link } from "react-router-dom";
import data from "../data/posts.json";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";


const Blog = () => {
  const { posts, categories } = data;
  const location = useLocation();

  const [activeCategory, setActiveCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");

  const postsPerPage = 6;

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromHome = params.get("category");

    if (categoryFromHome) {
      setActiveCategory(categoryFromHome);
      setCurrentPage(1);
    }
  }, [location.search]);

  const filteredPosts =
    activeCategory === "all"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );


  return (
    <section className="blog-page py-5">
      <div className="container">

        
        <div className="text-center mb-5">
          <h1 className="blog-title">
            استكشف <span>مقالاتنا</span>
          </h1>
          <p className="blog-subtitle">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>

        {/* ===== Filters + View ===== */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
  <div className="blog-search">
      <input
        type="text"
        placeholder="ابحث في المقالات..."
        className="search-input"
      />
    </div>
          {/* Categories */}
          <div className="d-flex flex-wrap gap-2">
            <button
              className={`filter-btn ${activeCategory === "all" ? "active" : ""}`}
              onClick={() => {
                setActiveCategory("all");
                setCurrentPage(1);
              }}
            >
              جميع المقالات
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${
                  activeCategory === cat.name ? "active" : ""
                }`}
                onClick={() => {
                  setActiveCategory(cat.name);
                  setCurrentPage(1);
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>

          
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
  <div className="posts-count">
      عرض <strong>{filteredPosts.length}</strong> مقال
    </div>
          <div className="view-toggle d-flex gap-2">
           
            <button
              className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
            >
              <span className="grid-icon">
                <i></i><i></i>
                <i></i><i></i>
              </span>
            </button>

            <button
              className={`view-btn ${viewMode === "list" ? "active" : ""}`}
              onClick={() => setViewMode("list")}
            >
              ☰
            </button>
          </div>     </div>

        {/* ===== Posts ===== */}
        <div className={`row g-4 ${viewMode === "list" ? "list-view" : ""}`}>
          {currentPosts.map((post) => (
            <div
              key={post.id}
              className={viewMode === "grid" ? "col-lg-4 col-md-6" : "col-12"}
            >
              <Link to={`/blog/${post.slug}`} className="post-card">

                {/* image */}
                <div className="post-img">
                  <img src={post.image} alt={post.title} />
                  <span className="post-badge">{post.category}</span>
                </div>

                {/* content */}
                <div className="post-content">
                  <div className="post-meta">
                    <span>{post.readTime} دقائق للقراءة</span>
                    <span>• {post.date}</span>
                  </div>

                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-excerpt">{post.excerpt}</p>

                  <div className="post-footer">
                    <div className="author">
                      <img src={post.author.avatar} alt={post.author.name} />
                      <div>
                        <strong>{post.author.name}</strong>
                        <span>{post.author.role}</span>
                      </div>
                    </div>

                    <span className="read-more">
                      اقرأ المقال <span className="arrow">←</span>
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* ===== Pagination ===== */}
        <div className="pagination-wrapper text-center mt-5">
          <button
            className="page-btn"
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          >
            ‹
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="page-btn"
            onClick={() =>
              setCurrentPage((p) => Math.min(p + 1, totalPages))
            }
          >
            ›
          </button>

          <p className="page-info">
            صفحة {currentPage} من {totalPages}
          </p>
        </div>

      </div>
    </section>
  );
};

export default Blog;
