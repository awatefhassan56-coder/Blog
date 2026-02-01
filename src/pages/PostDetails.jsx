import { useParams, Link } from "react-router-dom";
import data from "../data/posts.json";

const PostDetails = () => {
  const { slug } = useParams();
  const post = data.posts?.find(p => p.slug === slug);
const posts = data.posts ?? [];

  if (!post || posts.length === 0) {
  return null; 
}


  const sections = post.content
    .split("\n")
    .filter(line => line.startsWith("##"))
    .map(line => line.replace("##", "").trim());
const blocks = post.content.split("\n\n");

const intro = blocks[0];

const restBlocks = blocks.slice(1);

const headings = restBlocks.filter(b => b.startsWith("##"));

  return (
    <article className="post-details" dir="rtl">

<section
  className="post-hero"
  style={{ backgroundImage: `url(${post.image})` }}
>
  <div className="hero-overlay" />

  <div className="container hero-inner">

    {/* Breadcrumb */}
    <div className="hero-breadcrumb">
      <span>🏠</span>
      <span>المدونة</span>
      <span className="spanColor">إضاءة</span>
    </div>

    {/* Meta */}
    <div className="hero-meta">
         <span className="hero-category">إضاءة</span>
      <span className="hero-date">📅 {post.date}</span>
      <span className="hero-read">⏱ {post.readTime}</span>
     
    </div>

    {/* Title */}
    <h1 className="hero-title">
      {post.title}
    </h1>

    {/* Author */}
    <div className="hero-author">
      <img src={post.author.avatar} alt={post.author.name} />
      <div>
        <strong>{post.author.name}</strong>
        <br/>
        <span>{post.author.role}</span>
      </div>
    </div>

  </div>
</section>
<section className="post-content-section">
  <div className="container content-layout">

    {/* ===== SIDEBAR (LEFT - STICKY) ===== */}
    <aside className="content-sidebar">
      <div className="sidebar-box">

        <div className="sidebar-header">
             <button className="sidebar-toggle">☰</button>
          <span>محتويات المقال</span>
         
        </div>

        <ul className="sidebar-list">
          {post.content
            .split("\n")
            .filter(line => line.startsWith("##"))
            .map((line, i) => (
              <li key={i}>
                <span className="step">{i + 1}</span>
                <a href={`#section-${i}`}>
                  {line.replace("##", "").trim()}
                </a>
              </li>
            ))}
        </ul>

      </div>
    </aside>

    {/* ===== MAIN CONTENT (RIGHT) ===== */}
    
   <main className="post-content">

  {/* ===== INTRO PARAGRAPH ===== */}
  <p className="content-text">
    {intro}
  </p>

  {/* ===== REST OF CONTENT ===== */}
  {restBlocks.map((block, i) => {

    if (block.startsWith("##")) {
      const title = block.replace("##", "").trim();
      const index = headings.indexOf(block);

      return (
        <h2
          key={i}
          className="content-heading"
          id={`section-${index}`}
        >
          <span className="heading-icon">
            <i className="fa-solid fa-camera icon"></i>
          </span>
          {title}
        </h2>
      );
    }

    return (
      <p key={i} className="content-text">
        {block}
      </p>
    );
  })}
</main>



  </div>
</section>

<section className="post-meta-section">
  <div className="post-meta-layout">

    <div className="post-meta-right">

      {/* TAGS */}
      <div className="tags-card">
              <div className="shareTIT"> <span className="share">
                <i class="fa-solid fa-tags"></i></span>
                  <h4>الوسوم</h4>
                   </div>

        <div className="tags">
          {post.tags.map((tag, i) => (
            <span key={i} className="tag">#{tag}</span>
          ))}
        </div>
      </div>

      <div className="share-card">
      <div className="shareTIT"> <span className="share"><i className="fa-solid fa-share-nodes "></i></span> <h4>شارك المقال</h4></div>
        <div className="share-icons">
          <span>🔗</span>
          <span>💬</span>
          <span>in</span>
          <span>X</span>
        </div>
      </div>

      <div className="author-card">
        <img src={post.author.avatar} alt={post.author.name} />
        <div>
          <small className="label">كاتب المقال</small>
          <h5>{post.author.name}</h5>
          <p>{post.author.role}</p>
        </div>
      </div>

    </div>

    
    <aside className="post-meta-left">

      <div className="date-read-grid">
 <div className="date-card">
  <i className="fa-solid fa-clock icon"></i>
          <strong>{post.readTime}</strong>
          <small>وقت القراءة</small>
        </div>
        <div className="date-card">
          <i className="fa-solid fa-calendar icon"></i>
          <strong>{post.date}</strong>
          <small>تاريخ النشر</small>
        </div>

       

      </div>

      <div className="subscribe-card">
        <i className="fa-solid fa-envelope mail-icon"></i>
        <h4>لا تفوت جديدنا</h4>
        <p>اشترك للحصول على أحدث المقالات</p>
        <button>تصفح المزيد</button>
      </div>

    </aside>

  </div>
</section>
<section className="related-posts-section">
  <div className="container my-5" dir="rtl">

  <div className="d-flex justify-content-between align-items-center mb-4">
    <div className="d-flex justify-content-between align-items-center"><i class="fa-solid fa-images text-danger fs-3"></i>
      <div className="me-3"><h3 className="fw-bold mb-1 text-white">مقالات قد تعجبك</h3>
      <p className="mb-0 text-light">محتوى مشابه قد يهمك</p>
    </div></div>

    <Link to="/blog" className="view-all-btn text-danger">
  عرض الكل
</Link>

  </div>

  <div className="row g-4">
    {posts
      .filter(p => p.id !== post.id)
      .slice(0, 3)
      .map(item => (
       <div className="col-lg-4 col-md-6" key={item.id}>
  <div className="related-card">

    <img src={item.image} alt={item.title} />

    <div className="related-body">

      <h5 className="related-title">
        {item.title}
      </h5>

      <div className="related-footer">

        <div className="related-author">
          <img
            src={item.author.avatar}
            alt={item.author.name}
          />
          <span>{item.author.name}</span>
        </div>

        <span className="related-read">
          {item.readTime}
        </span>

      </div>

    </div>
  </div>
</div>

      ))}
  </div>

</div>
</section>




    </article>
  );
};

export default PostDetails;
