import React from 'react';
import CardLoop from './CardLoop';

const ViewCart = () => {
  const products = [
    { title: 'Fancy Product', prix: '9999 dh', image: 'aziz.png' },
    { title: 'Special Item', prix: '149 dh', image: 'aziz.png' },
    { title: 'Sale Item', prix: '8888 dh', image: 'aziz.png' },
    { title: 'Popular Item', prix: '250 dh', image: 'aziz.png' },
  ];

  return (
    <div>
      <CardLoop products={products} />
    </div>
  );
};

export default ViewCart;
