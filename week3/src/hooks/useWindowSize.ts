import { useState, useEffect, useRef } from "react";

const useWindowSize = () => {
  const [windowDetails, setWindowDetails] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const prevWindowDetails = useRef(windowDetails);

  useEffect(() => {
    const handleResize = () => {
      console.log("Window resized");
      const newWindowDetails = {
        width: window.innerWidth,
        height: window.innerHeight,
      };
      if (
        newWindowDetails.width !== prevWindowDetails.current.width ||
        newWindowDetails.height !== prevWindowDetails.current.height
      ) {
        setWindowDetails(newWindowDetails);
        prevWindowDetails.current = newWindowDetails;
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return windowDetails;
};

export default useWindowSize;
