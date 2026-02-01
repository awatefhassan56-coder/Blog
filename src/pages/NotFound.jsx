import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section
      className="not-found d-flex align-items-center justify-content-center"
      style={{ minHeight: "100vh" }}
      dir="rtl"
    >
      <div className="text-center">
        <h1 style={{ fontSize: "96px", fontWeight: "800" }}>404</h1>
        <h3>الصفحة غير موجودة</h3>
        <p>يبدو أنك وصلت إلى رابط غير صحيح</p>

        <Link to="/" className="back-home">
          الرجوع إلى الرئيسية
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
