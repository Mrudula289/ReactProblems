import { useState, useEffect } from "react";

function JokeApp() {
  const [joke, setJoke] = useState("");

  const fetchJoke = async () => {
    try {
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

      const data = await response.json();

      setJoke(`${data.setup} 😂 ${data.punchline}`);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div>
      <h1>Random Joke Generator</h1>

      <p>{joke}</p>

      <button onClick={fetchJoke}>
        Get New Joke
      </button>
    </div>
  );
}

export default JokeApp;