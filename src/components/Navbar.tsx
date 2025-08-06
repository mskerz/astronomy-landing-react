import { HashLink } from "react-router-hash-link";
import { Rocket } from "lucide-react";
import "./navbar.css"; // ใช้สำหรับ custom font หรือ animation เพิ่มเติม

const menuItem = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Community", href: "#community" },
  { label: "Contact", href: "#contact" },
];
export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-sm   transition-all">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <HashLink
          smooth
          to="/#home"
          className="flex items-center space-x-2 group"
        >
          <Rocket
            className="icon-logo-navbar"
            size={24}
          />
          <span className="text-white font-bold text-xl tracking-wider group-hover:text-indigo-300 transition">
            AstroHub
          </span>
        </HashLink>

        {/* Menu */}
        <ul className="hidden md:flex space-x-6">
          {menuItem.map((item, i) => (
            <li key={i}>
              <HashLink
                smooth
                to={`/${item.href}`}
                className="text-menu-item"
              >
                {item.label}
              </HashLink>
            </li>
          ))}
        </ul>

        {/* Mobile Icon (คุณสามารถต่อยอดเป็นเมนู burger ได้) */}
        <div className="md:hidden">{/* future mobile menu toggle */}</div>
      </div>
    </nav>
  );
}
