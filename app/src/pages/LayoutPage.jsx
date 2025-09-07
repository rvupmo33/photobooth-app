import React from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Card from "../components/Card";
import imgA1 from "/public/assets/A/A1.png";
import imgB1 from "/public/assets/B/B2.png";
import imgC1 from "/public/assets/C/C2.png";

const LayoutPage = () => {
  const navigate = useNavigate();

  const handleLayoutClick = (layout, pose) => {
    navigate("/camera", { state: { layout, pose } });
  };

  return (
    <div>
      <NavBar />
      {/* Main Content */}
      <div className="container-2">
        <h3>choose your layout</h3>
        <p className="undertext">note: there are 3 seconds for each shot</p>
        <div className="card-container">
          <Card
            layout="A"
            pose="1"
            image={imgA1}
            onClick={() => handleLayoutClick("A", 1)}
          />
          <Card
            layout="B"
            pose="2"
            image={imgB1}
            onClick={() => handleLayoutClick("B", 2)}
          />
          <Card
            layout="C"
            pose="3"
            image={imgC1}
            onClick={() => handleLayoutClick("C", 3)}
          />
          {/* <Card layout="D" pose="4" onClick={() => handleLayoutClick("D", 4)} /> */}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LayoutPage;
