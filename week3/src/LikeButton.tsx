import React, { useState } from "react";

const LikeButton = () => {
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [error, setError] = useState(false);

  const handleClick = () => {
    setError(false);
    const chance = Math.random();
    setLoading(true);
    setTimeout(() => {
      if (chance < 0.5) {
        setLiked(!liked);
      } else {
        setError(true);
      }
      setLoading(false);
    }, 3000);
  };

  return (
    <div>
      <button
        style={{
          backgroundColor: hovered ? "#fff" : liked ? "#f00" : "transparent",
          color: hovered ? "#f00" : liked ? "#fff" : "#888",
          border: "1px solid",
          borderColor: hovered ? "#f00" : liked ? "#f00" : "#888",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
          transition: "background-color 0.3s ease, color 0.3s ease",
        }}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {loading ? "Loading..." : liked ? "Liked" : "Like"}
      </button>
      {error && <p>An error occurred</p>}
    </div>
  );
};

export default LikeButton;
