import React from 'react';

export default function Cards(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} width="200px" />

      <h2>{props.name}</h2>

      <p>{props.description}</p>

      <h4>{props.category}</h4>

      <h3>₹ {props.price}</h3>
    </div>
  );
}