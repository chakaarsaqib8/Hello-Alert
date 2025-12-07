import React from 'react'

const Button = () => {
    const handleClick = () => {
    alert("Hello from React!");
  };
  return (
   <div className="container">
      <button className="btn" onClick={handleClick}>
        Click Me
      </button>
    </div>
  )
}

export default Button
