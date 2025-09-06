import { Github } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  return (
    <div>
      <nav className="navbar">
        <h1 className="logo">lovella</h1>
        <ul className="nav-links">
          <li onClick={() => navigate("/")}>home</li>
          <li onClick={() => navigate("/features")}>features</li>
          {/* <li onClick={() => navigate("/contact")}>contact</li> */}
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
