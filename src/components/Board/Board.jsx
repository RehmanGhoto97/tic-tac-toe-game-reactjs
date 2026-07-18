/* eslint-disable react/prop-types */
// eslint-disable-next-line no-unused-vars
import React from "react";
import Box from "../box/Box";
import "./board.css";

// eslint-disable-next-line no-unused-vars
const Board = ({board, onClick,id}) => {
  // const boxes = [...Array(9)].map((_, index) => <Box key={index} />);
  return (
    <div className="board">
      {board.map((item,id) => (
        // eslint-disable-next-line react/jsx-key
        <Box value={item} id={id} onClick={()=>onClick(id)} />
      ))}
    </div>
  );
};

export default Board;
