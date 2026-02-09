import React, { useState, useEffect } from "react";
import { Button } from "react-bootstrap";
import useFetch from "./hooks/useFetch";

const CustomHook = () => {
  const url = "https://dummyjson.com/test";
  const { data, loading, error } = useFetch(url);

  return (
    <div>
      <h2>Custom useFetch hook </h2>
      <h3>Searched url - {url}</h3>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}
      <Button variant="primary" onClick={() => window.location.reload()}>
        Reload
      </Button>
    </div>
  );
};

export default CustomHook;
