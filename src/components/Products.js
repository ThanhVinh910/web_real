import React from "react";

const products = [
  { img: "/image/shoes1.png", price: "$100.99", stars: 5 },
  { img: "/image/shoes2.png", price: "$200.99", stars: 4.5 },
  { img: "/image/shoes3.png", price: "$175.99", stars: 3.5 },
  { img: "/image/shoes4.png", price: "$120.99", stars: 4 },
  { img: "/image/shoes5.png", price: "$150.99", stars: 5 },
  { img: "/image/shoes6.png", price: "$220.99", stars: 4.5 },
  { img: "/image/shoes.png", price: "$110.99", stars: 3 },
  { img: "/image/shoes7.png", price: "$150.99", stars: 4.5 },
];

const renderStars = (stars) => {
  const full = Math.floor(stars);
  const half = stars % 1 !== 0;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <>
      {[...Array(full)].map((_, i) => (
        <i key={"f" + i} className="fa-solid fa-star"></i>
      ))}
      {half && <i className="fa-solid fa-star-half-stroke"></i>}
      {[...Array(empty)].map((_, i) => (
        <i key={"e" + i} className="fa-regular fa-star"></i>
      ))}
    </>
  );
};

const Products = () => (
  <div className="products" id="Products">
    <h1>Products</h1>
    <div className="box">
      {products.map((p, idx) => (
        <div className="card" key={idx}>
          <div className="small_card">
            <i className="fa-solid fa-heart"></i>
            <i className="fa-solid fa-share"></i>
          </div>
          <div className="image">
            <img src={p.img} alt="shoes" />
          </div>
          <div className="products_text">
            <h2>NIKE</h2>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
            <h3>{p.price}</h3>
            <div className="products_star">{renderStars(p.stars)}</div>
            <a href="#" className="btn">
              Add To Cart
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Products;
