import React from "react";
import test from "../images/test1.png";

const Card = (props) => {
  return (
    <div className="card" onClick={props.onClick}>
      <div>
        <img src={test} alt="" />
        <h3>Layout {props.layout}</h3>
        <p>{props.pose} Pose</p>
      </div>
    </div>
  );
};

export default Card;
