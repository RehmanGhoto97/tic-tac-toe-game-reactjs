/* eslint-disable react/prop-types */
import "./box.css";
// eslint-disable-next-line no-unused-vars
import React from "react";

const Box = ({ value, id, onClick }) => {
  return (
    <button className="box" key={id} onClick={onClick}>
      {value}
    </button>
  );
};

export default Box;
