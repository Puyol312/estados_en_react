import React from "react";

type MyButtonProp = {
  type: "submit" | "reset" | "button";
  children: any;
}

function MyButton({ type, children }:MyButtonProp){ 
  let className;
  if (type === "submit") {
    className = "btn btn-primary";
  } else { 
    className = "btn btn-subtle me-2";
  }
  return (
    <button type={type} className={ className }>{ children }</button>
  )
}

export { MyButton }