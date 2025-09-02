import { Github, Heart } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";

const FramePage = () => {
  // const navigate = useNavigate();
  return (
    <>
      <NavBar />
      {/* Main Content */}
      <div className="container-1"></div>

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

export default FramePage;
