import React from 'react';
import Button from './Button';

const styles = {
  card: {
    border: '1px solid #e0e0e0',
    borderRadius: 8,
    padding: 12,
    width: 400,
    boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
    textAlign: 'center',
    background: '#fff',
  },
  image: {
    width: '100%',
    height: 400,
    borderRadius: 6,
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    margin: '8px 0',
    color: '#333',
  },
  price: {
    color: '#000000ff',
    fontWeight: 700,
    margin: 0,
  },
};

const Card = ({ title, prix, image,text }) => {
  return (
    <div style={styles.card}>
      <img src={image} alt={title} style={styles.image} />
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.price}>{prix}</p><br />
      <Button>add to card </Button>
    </div>
  );
};

export default Card;
