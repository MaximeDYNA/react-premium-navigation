import { useState } from "react";
import "./Navigation.css";
import logo from "../../assets/images/logo.png";
import navigation from "../../constants/navigation";


function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="header">
      <div className="container">

        <a href="/" className="logo">
          <img src={logo} alt="KibaOne Logo" />
        </a>

        <button
            className="menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
        >
            {isOpen ? "✕" : "☰"}
        </button>

        <nav className={`navigation ${isOpen ? "open" : ""}`}>
            <ul className="nav-links">
                {navigation.map((item) => (
                    <li key={item.id}>
                        <a href={item.href}
                            className={item.isActive ? "active" : ""}
                        >
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>

        <button className="btn-primary">
          Get Started
        </button>

      </div>
    </header>
  );
}

export default Navigation;