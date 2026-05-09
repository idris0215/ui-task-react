import React, { useEffect, useState } from 'react';
import Cards from './cards';
import './cards.css';

export default function CardEx() {

  const [food, setFood] = useState([]);

  useEffect(() => {

    async function handleFood() {

      let res = await fetch(
        "https://foods-two-iota.vercel.app/api/foods"
      );

      let data = await res.json();

      console.log(data);

      setFood(data);
    }

    handleFood();

  }, []);

  return (

    <div className="food-cards">

      {food.map((cv) => (

        <Cards
          key={cv.id}
          name={cv.name}
          image={cv.image}
          description={cv.description}
          category={cv.category}
          price={cv.price}
        />

      ))}

    </div>

  );
}