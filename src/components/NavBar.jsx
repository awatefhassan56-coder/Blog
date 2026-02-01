import { NavLink } from "react-router-dom";
import navLinks from "../data/navLinks";
import logo from "../assets/logo-GdqARQrt.png";

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg nav-custom py-3" dir="rtl">
      <div className="container">

        {/* اللوجو */}
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
        <img
  src={logo}
  alt="عدسة"
  width="50"
  height="50"
  className="rounded-circle"
/>

         <div>
<h4 className="mb-0 text-light fw-bold">عدسة</h4>
            <small className=" text-warning fs-6">عالم التصوير الفوتوغرافي</small>
          </div>
        </NavLink>

        {/* زر الموبايل */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* اللينكات */}
        <div className="collapse navbar-collapse justify-content-center" id="mainNav">
          <ul className="navbar-nav gap-4">
            {navLinks.map((link, index) => (
              <li className="nav-item" key={index}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive ? "nav-link active-link btn-orange" : "nav-link"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="d-flex align-items-center gap-3">
          <i className="fa-solid fa-magnifying-glass text-light search"></i>
          <button className="btn btn-orange rounded-pill px-4 fw-bold">
            ابدأ القراءة
          </button>
        </div>

      </div>
    </nav>
  );
}
