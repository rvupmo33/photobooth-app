import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import html2canvas from "html2canvas";

// Predefined frame options
const frameOptions = {
  A: [
    "/assets/A/A1.png",
    "/assets/A/A2.png",
    "/assets/A/A3.png",
    "/assets/A/A4.png",
    "/assets/A/A5.png",
    "/assets/A/A6.png",
  ],
  B: [
    "/assets/B/B1.png",
    "/assets/B/B2.png",
    "/assets/B/B3.png",
    "/assets/B/B4.png",
    "/assets/B/B5.png",
    "/assets/B/B6.png",
  ],
  C: [
    "/assets/C/C1.png",
    "/assets/C/C2.png",
    "/assets/C/C3.png",
    "/assets/C/C4.png",
    "/assets/C/C5.png",
    "/assets/C/C6.png",
  ],
  D: [
    "/assets/D/D1.png",
    "/assets/D/D2.png",
    "/assets/D/D3.png",
    "/assets/D/D4.png",
    "/assets/D/D5.png",
    "/assets/D/D6.png",
  ],
};

const EditPage = () => {
  const { state } = useLocation();
  const { layout, photos } = state || {};
  const frames = frameOptions[layout] || frameOptions["A"];
  const [selectedFrame, setSelectedFrame] = useState(frames[0]);

  const handleDownload = async () => {
    const strip = document.getElementById("photo-strip");
    const canvas = await html2canvas(strip, {
      backgroundColor: null,
    });
    const link = document.createElement("a");
    link.download = "photobooth-strip.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div>
      <NavBar />
      <div className="container-2">
        <h3>Edit Your Strip</h3>
        <p className="undertext">Pick a frame and download your strip</p>

        {/* Photo Strip */}
        <div id="photo-strip" className={`photo-strip layout-${layout}`}>
          <div className="photos">
            {layout === "B" ? (
              <>
                <img src={photos[0]} alt="snap-1" className="photo-slot top" />
                <img
                  src={photos[1]}
                  alt="snap-2"
                  className="photo-slot bottom"
                />
              </>
            ) : layout === "C" ? (
              <>
                <img src={photos[0]} alt="snap-1" className="photo-slot top" />
                <img
                  src={photos[1]}
                  alt="snap-2"
                  className="photo-slot middle"
                />
                <img
                  src={photos[2]}
                  alt="snap-3"
                  className="photo-slot bottom"
                />
              </>
            ) : (
              photos &&
              photos.map((p, i) => <img key={i} src={p} alt={`snap-${i}`} />)
            )}
          </div>

          {selectedFrame && (
            <img
              src={selectedFrame}
              alt="frame"
              className={`frame frame-${layout}`}
            />
          )}
        </div>

        {/* Frame Picker */}
        <div className="frame-picker">
          <p className="undertext">Select a frame:</p>
          <br />
          <br />
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {frames.map((f, i) => (
              <img
                key={i}
                src={f}
                alt={`frame-${i}`}
                className={selectedFrame === f ? "selected" : ""}
                onClick={() => setSelectedFrame(f)}
              />
            ))}
          </div>
        </div>

        <button className="button" onClick={handleDownload}>
          Download Strip
        </button>
      </div>
      <Footer />
      <br />
      <br />
      <br />
    </div>
  );
};

export default EditPage;
