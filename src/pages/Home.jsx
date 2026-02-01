import data from "../data/posts.json";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const { posts, categories, siteInfo } = data;
const categoryIcons = {
  "إضاءة": "fa-sun",
  "بورتريه": "fa-user",
  "مناظر طبيعية": "fa-mountain-sun",
  "تقنيات": "fa-sliders",
  "معدات": "fa-sun"
};

export default function Home() {
     const navigate = useNavigate();
  return (
    <>
    <section className="hero" dir="rtl">
      <div className="container hero-content text-center">

        <div className="hero-badge">
          <span></span>
          مرحباً بك في عدسة
          <span></span>
        </div>

        <h1 className="hero-title">
          اكتشف <span>فن</span>
          <br />
          التصوير الفوتوغرافي
        </h1>

        <p className="hero-desc">
          انغمس في أسرار المحترفين ونصائح عملية
          <br />
          لتطوير مهاراتك في التصوير.
        </p>

       <div className="hero-actions">
       <Link to="/blog" className="hero-btn-primary">
  استكشف المقالات
  <span className="arrow">←</span>
</Link>

  <button className="hero-btn-outline">
    <i className="fa-solid fa-circle-info"></i>
    اعرف المزيد
  </button>

  
</div>


        <div className="hero-stats">
          <div className="stat-card">
            <i className="fa-solid fa-pen-nib"></i>
            <h3>6</h3>
            <span>كاتب</span>
          </div>

          <div className="stat-card">
            <i className="fa-solid fa-folder"></i>
            <h3>4</h3>
            <span>تصنيفات</span>
          </div>

          <div className="stat-card">
            <i className="fa-solid fa-users"></i>
            <h3>10 ألف+</h3>
            <span>قارئ</span>
          </div>

          <div className="stat-card">
            <i className="fa-solid fa-newspaper"></i>
            <h3>50+</h3>
            <span>مقالة</span>
          </div>
        </div>

      </div>
    </section>
    <section className="home-categories" dir="rtl">
  <div className="home-categories-header">
    <span className="home-badge">
      التصنيفات
      <span className="dot"></span>
      <span className="dot"></span>
    </span>

    <h2>استكشف حسب الموضوع</h2>
    <p>اعثر على محتوى مصمم حسب اهتماماتك</p>
  </div>

  <div className="home-categories-grid">
    {data.categories.map((cat) => (
      <div
        key={cat.name}
        className="category-box"
        onClick={() =>
          navigate(`/blog?category=${encodeURIComponent(cat.name)}`)
        }
      >
        <div className="icon-box">
  <i
    className={`fa-solid ${
      categoryIcons[cat.name] || "fa-folder"
    }`}
  ></i>
</div>


        <h4>{cat.name}</h4>
        <span>{cat.count} مقالة</span>
      </div>
    ))}
  </div>
</section>
<section className="featured-posts py-5">
  <div className="container">

      <div className="latest-header">
    <div>
        <span className="home-badge">
      
      <span className="dot"></span>
      <span className="dot"></span>

مميز
   </span>
      <h2> مقالات مختارة</h2>
      <p> محتوى منتقى لبدء رحلة تعلمك</p>
    </div>

    <a href="/blog" className="view-all back-btn">
      عرض الكل <span className="btnSpan" >&gt;</span> 
    </a>
  </div>

    {posts.filter(p => p.featured).slice(0, 3).map(post => (
      <div key={post.id} className="featured-card mb-5">
        <div className="row g-0 align-items-stretch">

          <div className="col-lg-6">
            <div className="featured-image">
              <img src={post.image} alt={post.title} />
              <span className="badge badge-star">
                ★ مميز
              </span>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="featured-content h-100 d-flex flex-column justify-content-between">

              <div>
                <div className="meta mb-3">
                  <span className="badge badge-category">
                    {post.category}
                  </span>
                  <span className="meta-time">
                    ⏱ {post.readTime}
                  </span>
                </div>

                <h3 className="post-title">{post.title}</h3>
                <p className="post-excerpt">{post.excerpt}</p>
              </div>

              <div className="post-footer d-flex justify-content-between align-items-center">
                <div className="author d-flex align-items-center gap-2">
                  <img src={post.author.avatar} alt={post.author.name} />
                  <div>
                    <div className="author-name">{post.author.name}</div>
                    <div className="author-role">{post.author.role}</div>
                  </div>
                </div>

               <Link to={`/blog/${post.slug}`} className="read-more">
  اقرأ المقال ←
</Link>

              </div>

            </div>
          </div>

        </div>
      </div>
    ))}

  </div>
</section>

<section className="latest-posts container">
  <div className="latest-header">
    <div>
        <span className="home-badge">
      
      <span className="dot"></span>
      <span className="dot"></span>
      الاحداث
    </span>
      <h2>أحدث المقالات</h2>
      <p>محتوى جديد طازج من المطبعة</p>
    </div>

    <a href="/blog" className="view-all">
      عرض جميع المقالات →
    </a>
  </div>

  <div className="latest-grid">
  {posts.slice(0, 3).map((post) => (
    <Link
      key={post.id}
      to={`/blog/${post.slug}`}
      className="post-card-link"
    >
      <article className="post-card">

        <div className="post-image">
          <img src={post.image} alt={post.title} />
          <span className="post-badge">{post.category}</span>
        </div>

        <div className="post-content">
          <div className="post-meta">
            <span>{post.readTime}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>

          <h3 className="post-title">{post.title}</h3>
          <p className="post-excerpt">{post.excerpt}</p>

          <div className="post-footer">
            <div className="post-author">
              <img src={post.author.avatar} alt={post.author.name} />
              <div>
                <strong>{post.author.name}</strong>
                <span>{post.author.role}</span>
              </div>
            </div>

            <span className="post-arrow">→</span>
          </div>
        </div>

      </article>
    </Link>
  ))}
</div>

</section>



    <section className="newsletter-section" dir="rtl">
  <div className="newsletter-box">

    <div className="newsletter-icon">
      <i className="fa-regular fa-envelope"></i>
    </div>

    <h2 className="newsletter-title">
      اشترك في <span>نشرتنا الإخبارية</span>
    </h2>

    <p className="newsletter-text">
      احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة
      في بريدك الإلكتروني
    </p>

    <div className="newsletter-form">
        <input
        type="email"
        placeholder="أدخل بريدك الإلكتروني"
      />
      <button className="newsletter-btn">
        اشترك الآن
      </button>

      
    </div>

    <div className="newsletter-footer">
        <div className="newsletter-users">
        
        <img src="https://i.pravatar.cc/28?img=1" />
        <img src="https://i.pravatar.cc/28?img=2" />
        <img src="https://i.pravatar.cc/28?img=3" />
        <span>انضم لـ <b>10,000+</b> مصور</span>
      </div>
      <span>بدون إزعاج</span>
      <span>إلغاء الاشتراك في أي وقت</span>
      

      
    </div>

  </div>
</section>

    </>
  );
}
