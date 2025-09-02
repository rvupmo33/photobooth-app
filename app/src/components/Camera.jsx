import React, { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";

const videoConstraints = {
  width: 500,
  facingMode: "user",
};

const Camera = () => {
  const webcamRef = useRef(null);
  const [photos, setPhoto] = useState([]);
  const [countdown, setCountdown] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    setPhoto((prev) => [...prev, imageSrc]);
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

        if (round < 3) {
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

  const onUserMedia = (e) => {
    console.log(e);
  };

  return (
    <div>
      <Webcam
        ref={webcamRef}
        audio={false}
        screenshotFormat="image/png"
        videoConstraints={videoConstraints}
        onUserMedia={onUserMedia}
        mirrored={true}
      />
      {/*  */}
      <div style={{ margin: "10px" }}>
        <button onClick={startPhotoBooth} disabled={isRunning}>
          {isRunning ? "Running..." : "Start Booth"}
        </button>
      </div>
      {/*  */}
      {countdown !== null && (
        <h1 style={{ fontSize: "48px", margin: "20px" }}>
          {countdown || "📸"}
        </h1>
      )}

      {photos.length > 0 && (
        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          {photos.map((p, i) => (
            <img
              key={i}
              src={p}
              alt={`snap-${i}`}
              style={{ width: "120px", border: "2px solid black" }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Camera;
