import React, { useState, useEffect } from "react";

const App = () => {
  const [image, setImage] = useState();

  const fetchDog = () => {
    fetch("https://dog.ceo/api/breeds/image/random")
      .then((res) => res.json())
      .then((data) => setImage(data.message));
  };

  useEffect(() => {
    fetchDog();
  }, []);

  if (!image) return <p>Loading...</p>;

  return (
    <div>
      <button onClick={fetchDog}>New Dog</button>
      <img src={image} alt="A Random Dog" />
    </div>
  );
};

export default App;
