import React, { useState, useEffect } from "react";
import useWindowSize from "./hooks/useWindowSize";

const WindowResize = () => {
  const { width, height } = useWindowSize();

  return (
    <div>
      <h1>Window Resize</h1>
      <p>Width: {width}</p>
      <p>Height: {height}</p>
    </div>
  );
};

export default WindowResize;
