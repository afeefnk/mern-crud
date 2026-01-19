import React from "react";

const Button = ({ text, type , className, disabled , onClick }) => {
  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
