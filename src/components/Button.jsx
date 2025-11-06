import React from 'react';

const Button = (props) => {
    const buttonStyle = {
        border: 'none',
        color: '#00000',
        padding: '10px 20px',
        textAlign: 'center',
        textDecoration: 'none',
        display: 'inline-block',
        fontSize: '16px',
        margin: '4px 2px',
        cursor: 'pointer',
        borderRadius: '4px',
        transition: 'background-color 0.3s ease'
    };

    return (
        <button style={buttonStyle} >{props.children}</button>
    );
};

export default Button;