// create your App component here
import React, { useEffect, useState } from 'react'

const myApi = 'https://dog.ceo/api/breeds/image/random'

function App() {

const [dogBreed, setDogBreed] = useState(null);
const [isLoaded, setIsLoaded] = useState(false);

useEffect(() => {
	fetch(myApi)
		.then((response) => response.json())
		.then((data) => {
			setDogBreed(data.message);
			setIsLoaded(true);
		});
}, []);

  if (!isLoaded) return <p>Loading...</p>;
  
  return <img src={dogBreed} alt='A Random Dog'></img>
}

export default App;