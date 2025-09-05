import { useLocation, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";

const layoutConstraints = {
  A: { width: 1240, height: 1248, facingMode: "user" },
  B: { width: 1000, height: 1400, facingMode: "user" },
  C: { width: 1080, height: 1920, facingMode: "user" },
  D: { width: 800, height: 1200, facingMode: "user" },
};

const CameraPage = () => {
  const navigate = useNavigate();

  const { state } = useLocation();
  const layout = state?.layout || "A";
  const pose = state?.pose || 1;

  const webcamRef = useRef(null);
  const [photos, setPhoto] = useState([]);
  const [countdown, setCountdown] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [filter, setFilter] = useState("none");

  const videoConstraints = layoutConstraints[layout] || layoutConstraints["A"];

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) {
      setPhoto((prev) => [...prev, imageSrc]);
    } else {
      console.warn("No screenshot captured (null)");
    }
  }, [webcamRef]);

  const startPhotoBooth = () => {
    if (isRunning) return;
    setPhoto([]);
    setIsRunning(true);
    runCountdown(1);
  };

  const runCountdown = (round) => {
    let timeLeft = 3;
    setCountdown(timeLeft);

    const timer = setInterval(() => {
      timeLeft -= 1;
      setCountdown(timeLeft);

      if (timeLeft === 0) {
        clearInterval(timer);
        capture();

        if (round < pose) {
          setTimeout(() => runCountdown(round + 1), 1000);
        } else {
          setTimeout(() => {
            setCountdown(null);
            setIsRunning(false);
          }, 1000);
        }
      }
    }, 1000);
  };

  useEffect(() => {
    if (!isRunning && photos.length === pose && photos.length > 0) {
      console.log("Navigating with photos:", photos);
      navigate("/results", { state: { layout, pose, photos } });
    }
  }, [isRunning, photos, pose, layout, navigate]);

  const onUserMedia = (e) => {
    console.log(e);
  };

  return (
    <div>
      <NavBar />
      <div className="container-2">
        <div className="blackCircle"></div>
        <p className="undertext">
          layout: {layout} | poses: {pose}
        </p>
        <br />
        <div className="photobooth">
          <div>
            <div className="booth">
              <Webcam
                className="webcam"
                ref={webcamRef}
                audio={false}
                screenshotFormat="image/png"
                videoConstraints={videoConstraints}
                onUserMedia={onUserMedia}
                mirrored={true}
                style={{ filter: filter }}
              />

              {photos.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  {photos.map((p, i) => (
                    <img
                      key={i}
                      src={p}
                      alt={`snap-${i}`}
                      style={{
                        width: "120px",
                        border: "2px solid black",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            {countdown !== null && (
              <p className="countdown">{countdown || "pose!"}</p>
            )}
          </div>

          {/* Start button */}
          <div style={{ margin: "10px" }}>
            <button
              className="button"
              onClick={startPhotoBooth}
              disabled={isRunning}
            >
              {isRunning ? "Running..." : "Start Booth"}
            </button>
          </div>

          <div className="filter-container">
            <p className="undertext">select a filter:</p>
            <div className="button-container">
              <button onClick={() => setFilter("none")}>None</button>
              <button onClick={() => setFilter("grayscale(100%)")}>
                Grayscale
              </button>
              <button onClick={() => setFilter("sepia(60%)")}>Sepia</button>
              <button onClick={() => setFilter("contrast(150%)")}>
                Contrast
              </button>
              <button onClick={() => setFilter("blur(1px)")}>Blur</button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CameraPage;
