import React from "react";
import { Camera } from "lucide-react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const WelcomePage = () => {
  const navigate = useNavigate();
  return (
    <>
      <NavBar />

      {/* Main Content */}
      <div className="container-1">
        <div className="blackCircle"></div>

        <h1 className="title">lovella</h1>
        <h2 className="subtitle">a photobooth app</h2>

        {/* Hero Postage Stamp */}
        <div className="hero-stamp">
          <div className="stamp-border">
            <div className="stamp-inner">
              <Camera size={48} />
              <span className="stamp-text">photo booth</span>
              <div className="stamp-date">est. 2024</div>
            </div>
          </div>
        </div>

        <div className="button" onClick={() => navigate("/layout")}>
          get started
        </div>
        <Footer />
      </div>
    </>
  );
};

export default WelcomePage;
