import React from "react";

const Card = (props) => {
  return (
    <div className="card" onClick={props.onClick}>
      <div>
        <img src={props.image} alt="" />
        <h3>Layout {props.layout}</h3>
        <p>{props.pose} Pose</p>
      </div>
    </div>
  );
};

export default Card;
