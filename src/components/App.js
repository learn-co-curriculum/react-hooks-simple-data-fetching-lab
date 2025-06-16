import { useState, useEffect } from 'react';

const App = () => {
  const [pageContent, setPageContent] = useState('Loading...')

  useEffect(() => {
    fetch('https://dog.ceo/api/breeds/image/random')
      .then(r => r.json())
      .then(dog => {
        setPageContent(<img src={dog.message} alt="A Random Dog"></img>)
      })
  }, [])

  return <p>{pageContent}</p>
}

export default App
