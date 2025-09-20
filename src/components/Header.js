import React from "react";

const Header = () => (
  <nav>
    <div className="logo">
      <h1>
        Shoe<span>s</span>
      </h1>
    </div>
    <ul>
      <li>
        <a href="#Home">Home</a>
      </li>
      <li>
        <a href="#Products">Products</a>
      </li>
      <li>
        <a href="#About">About</a>
      </li>
      <li>
        <a href="#Review">Review</a>
      </li>
      <li>
        <a href="#Servises">Servises</a>
      </li>
    </ul>
    <div className="icons">
      <i className="fa-solid fa-heart"></i>
      <i className="fa-solid fa-cart-shopping"></i>
      <i className="fa-solid fa-user"></i>
    </div>
  </nav>
);

export default Header;
