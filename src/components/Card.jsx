import React from 'react';

const Card = ({ title, subtitle, content }) => (
  <div className="card">
    <h5>{title}</h5>
    <small>{subtitle}</small>
    <p>{content}</p>
  </div>
);

export default Card;
