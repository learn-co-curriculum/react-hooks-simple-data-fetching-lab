import React, {useEffect, useState} from "react"
const API_URL = "https://dog.ceo/api/breeds/image/random"

function App() {
  const [image, setImage] = useState(null)

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setImage(data.message))
  }, [])

  if (!image) {
    return <p>Loading...</p>
  }

  return (
    <div>
      <img src={image} alt="A Random Dog"></img>
    </div>
  )
}

export default App
