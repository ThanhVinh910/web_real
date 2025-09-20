import React from "react";

const reviews = [
  {
    name: "Ranidi Lochana",
    img: "/image/girl_dp1.jpg",
    stars: 4.5,
    comment:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa repellat numquam atque dolores!",
  },
  {
    name: "Sayuru Tharanga",
    img: "/image/man_dp1.jpg",
    stars: 3.5,
    comment:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa repellat numquam atque dolores!",
  },
  {
    name: "Senuda Dilwan",
    img: "/image/man_dp2.jpg",
    stars: 2.5,
    comment:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa repellat numquam atque dolores!",
  },
  {
    name: "Kaveesha Vidurangi",
    img: "/image/gir_dp3.jpg",
    stars: 3.5,
    comment:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa repellat numquam atque dolores!",
  },
  {
    name: "John Deo",
    img: "/image/gir_dp2.jpg",
    stars: 4.5,
    comment:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa repellat numquam atque dolores!",
  },
  {
    name: "Charith Aruna",
    img: "/image/man_dp3.jpg",
    stars: 4.5,
    comment:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis, amet nesciunt voluptatem cum architecto ipsum vero nulla voluptatibus dolorum modi assumenda eum? Aliquid inventore velit ipsa repellat numquam atque dolores!",
  },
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

const Review = () => (
  <div className="review" id="Review">
    <h1>
      Customer's<span>review</span>
    </h1>
    <div className="review_box">
      {reviews.slice(0, 3).map((r, idx) => (
        <div className="review_card" key={idx}>
          <div className="card_top">
            <div className="profile">
              <div className="profile_image">
                <img src={r.img} alt="profile" />
              </div>
              <div className="name">
                <strong>{r.name}</strong>
                <div className="like">{renderStars(r.stars)}</div>
              </div>
            </div>
          </div>
          <div className="comment">
            <p>{r.comment}</p>
          </div>
        </div>
      ))}
    </div>
    <div className="review_box">
      {reviews.slice(3).map((r, idx) => (
        <div className="review_card" key={idx}>
          <div className="card_top">
            <div className="profile">
              <div className="profile_image">
                <img src={r.img} alt="profile" />
              </div>
              <div className="name">
                <strong>{r.name}</strong>
                <div className="like">{renderStars(r.stars)}</div>
              </div>
            </div>
          </div>
          <div className="comment">
            <p>{r.comment}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Review;
