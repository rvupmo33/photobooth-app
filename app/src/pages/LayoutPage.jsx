import React from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Card from "../components/Card";

const LayoutPage = () => {
  // const navigate = useNavigate();
  return (
    <div>
      <NavBar />
      {/* Main Content */}
      <div className="container-2">
        <h3>choose your layout</h3>
        <p className="undertext">note: there are 3 seconds for each shot</p>
        <div className="card-container">
          <Card layout="A" pose="1" />
          <Card layout="B" pose="2" />
          <Card layout="C" pose="3" />
          <Card layout="D" pose="4" />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LayoutPage;
