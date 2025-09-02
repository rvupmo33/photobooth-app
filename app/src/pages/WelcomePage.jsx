import React from "react";
import { Github, Heart, Camera } from "lucide-react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";

const WelcomePage = () => {
  const navigate = useNavigate();
  return (
    <>
      <NavBar />

      {/* Main Content */}
      <div className="container-1">
        <div className="blackCircle"></div>

        <h1 className="title">Lovella</h1>
        <h2 className="subtitle">A PhotoBooth App</h2>

        {/* Hero Postage Stamp */}
        <div className="hero-stamp">
          <div className="stamp-border">
            <div className="stamp-inner">
              <Camera size={48} />
              <span className="stamp-text">PHOTO BOOTH</span>
              <div className="stamp-date">Est. 2024</div>
            </div>
          </div>
        </div>

        <div className="button" onClick={() => navigate("/frames")}>
          Get Started
        </div>
      </div>

      <footer className="footer">
        &lt;Programmed /&gt; with{" "}
        <Heart
          strokeWidth={3}
          color={"#6d2932"}
          size={14}
          fill={"#6d2932"}
          className="heart-icon"
        />{" "}
        by AB
      </footer>
    </>
  );
};

export default WelcomePage;
