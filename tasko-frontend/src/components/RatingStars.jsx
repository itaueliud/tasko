import React from 'react';

function RatingStars({ rating }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i}>{i < rating ? '⭐' : '☆'}</span>
  ));
  return <div>{stars}</div>;
}

export default RatingStars;