// create your App component here
import React, { useEffect, useState } from "react";

function App() {
  const [dogImage, setDogImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/image/random")
      .then((res) => res.json())
      .then((data) => {
        setDogImage(data.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      {loading && <h2>Loading...</h2>}
      {dogImage && <img src={dogImage} alt="A Random Dog" />}
    </div>
  );
}

export default App;

