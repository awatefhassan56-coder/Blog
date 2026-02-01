export default function Footer() {
  return (
    <footer className="footer" dir="rtl">
      <div className="container">

        <div className="footer-top">
<div className="footer-col logo-col">
            <div className="footer-logo">ع</div>
            <h4>عدسة</h4>

            <p className="footer-desc">
              مدونة متخصصة في فن التصوير الفوتوغرافي،
              نشارك معكم أسرار المحترفين ونصائح عملية
              لتطوير مهاراتكم.
            </p>

            <div className="footer-icons">
              <i className="fa-brands fa-youtube"></i>
              <i className="fa-brands fa-linkedin-in"></i>
              <i className="fa-brands fa-github"></i>
              <i className="fa-brands fa-x-twitter"></i>
            </div>
          </div>
         

          <div className="footer-col center">
            <h4 className="footer-title">
             <span></span> التصنيفات 
            </h4>

            <ul>
              <li>إضاءة</li>
              <li>بورتريه</li>
              <li>مناظر طبيعية</li>
              <li>تقنيات</li>
            </ul>
          </div>

          <div className="footer-col center">
            <h4 className="footer-title">
            <span></span>  استكشف 
            </h4>

            <ul>
              <li>الرئيسية</li>
              <li>المدونة</li>
              <li>من نحن</li>
            </ul>
          </div>

           <div className="footer-col">
            <h4 className="footer-title">
             <span></span> ابقى على اطلاع 
            </h4>

            <p className="footer-desc">
              اشترك للحصول على أحدث المقالات
              والتحديثات.
            </p>

            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="footer-input"
            />

            <button className="footer-btn">
              اشترك
            </button>
          </div>

        </div>

        <div className="footer-bottom">
            <div>
            © 2026 عدسة. صُنع بكل ❤️ جميع الحقوق محفوظة.
          </div>
          <div>
            <span className="footerDES">سياسة الخصوصية</span>
            <span className="footerDES">شروط الخدمة</span>
          </div>

          
        </div>

      </div>
    </footer>
  );
}
