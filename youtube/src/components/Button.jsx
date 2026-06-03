import React from "react";
import ButtonList from "./ButtonList";

function Button({ name }) {
  return (
    <div>
      <button className="bg-gray-200 rounded-md mx-2 p-1 px-3">{name}</button>
    </div>
  );
}

export default Button;
