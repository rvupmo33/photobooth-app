import { Github } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  return (
    <div>
      <nav className="navbar">
        <h1 className="logo">Lovella</h1>
        <ul className="nav-links">
          <li onClick={() => navigate("/")}>Home</li>
          <li onClick={() => navigate("/features")}>Features</li>
          <li onClick={() => navigate("/contact")}>Contact</li>
        </ul>
        <div className="nav-extra">
          <a
            href="https://github.com/rvupmo33"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github />
          </a>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
