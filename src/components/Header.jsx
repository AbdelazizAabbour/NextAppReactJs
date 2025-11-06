import React from 'react';
import styles from './Header.module.css';
import Button from './Button';
import Ul from './Ul';
import Logo from './Logo';

function Header() {

  return (
    <header className={styles.header}>
      <Logo />
      <nav>
        <Ul />  
      </nav>
      <Button>Cart 0</Button>
    </header>
  );
}

export default Header;
