import React from 'react';
import Card from './Card';

const styles = {
  container: {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
    padding: 16,
    justifyContent: 'center',
  },
};

const CardLoop = ({ products }) => {
  return (
    <div style={styles.container}>
      {products.map((item, index) => (
        <Card
          key={index}
          title={item.title}
          prix={item.prix}
          image={item.image}
        />
      ))}
    </div>
  );
};

export default CardLoop;
