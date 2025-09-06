import React from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import DownArrow from "/public/downarrow.png";
import ShareArrow from "/public/sharearrow.png";
import Camera from "/public/camera.png";
import Frames from "/public/frames.png";

const features = [
  {
    image: Camera,
    title: "Capture the Fun",
    text: "Snap high-quality photos in seconds.",
  },
  {
    image: Frames,
    title: "Custom Frames",
    text: "Pick designs that match your event style.",
  },
  {
    image: DownArrow,
    title: "Instant Downloads",
    text: "Get your strips right away, no waiting.",
  },
  {
    image: ShareArrow,
    title: "Easy Sharing",
    text: "Share with friends or post online instantly.",
  },
];

const FeaturesPage = () => {
  return (
    <div>
      <NavBar />
      <div className="container-2">
        <h2 className="section-title">features</h2>
        <p className="undertext">strike a pose while we frame the fun</p>

        <div className="card-container feat-cont">
          {features.map((f, i) => (
            <div key={i} className="card">
              <img src={f.image} alt={f.title} />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FeaturesPage;
