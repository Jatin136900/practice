import { useEffect, useState } from "react";
import Card from "./Card";

const bg = ["red", "green", "blue", "yellow", "orange", "purple"];

function App() {
  const [randomBg, setRandomBg] = useState([]);

  let temp = [];
  let temp2 = [];

  useEffect(() => {
    for (let i = 0; i < bg.length; i++) {
      const randomValue = getRandomValue();
      if (temp.includes(randomValue)) {
        i--;
      } else {
        temp.push(randomValue);
      }
    }

    for (let i = 0; i < bg.length; i++) {
      const randomValue = getRandomValue();
      if (temp2.includes(randomValue)) {
        i--;
      } else {
        temp2.push(randomValue);
      }
    }

    setRandomBg([...temp, ...temp2]);
  }, []);

  function getRandomValue() {
    const randomIndex = Math.floor(Math.random() * bg.length);
    return randomIndex;
  }

  return (
    <div className="w-full min-h-screen bg-black flex flex-col items-center py-10">

      <h1 className="text-3xl font-bold mb-8 tracking-wide text-white">
        Flip Card
      </h1>

      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {randomBg.map((obj, index) => (
          <Card key={index} bg={bg[obj]} />
        ))}
      </div>
    </div>
  );
}

export default App;
