import { Heart } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <>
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

export default Footer;
