import React from "react";

const Ul = () => {
  const ulStyle = {
    listStyleType: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    gap: "20px",
    marginLeft: "-600px",
  };
    return (
    
        <nav>
        <ul style={ulStyle}>
          <li>Home</li>
          <li>About</li>
          <li>Shop</li>
        </ul>
      </nav>
    
    );
};
export default Ul;