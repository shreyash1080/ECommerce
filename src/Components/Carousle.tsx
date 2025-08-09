import React from "react";
import "../Components/Styles/Carsousle.css";

interface CarsousleProps {
  id: string; // unique identifier for each carousel instance
}

const Carsousle: React.FC<CarsousleProps> = ({ id }) => {
  const carouselId = `carousel-${id}`;

  return (
    <div
      id={carouselId}
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="2000"
    >
      {/* Indicators */}
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target={`#${carouselId}`}
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        ></button>
        <button
          type="button"
          data-bs-target={`#${carouselId}`}
          data-bs-slide-to="1"
          aria-label="Slide 2"
        ></button>
        <button
          type="button"
          data-bs-target={`#${carouselId}`}
          data-bs-slide-to="2"
          aria-label="Slide 3"
        ></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img
            className="d-block w-100"
            src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/f9aaef0525b690bc.jpeg?q=60"
            alt="First slide"
          />
        </div>
        <div className="carousel-item">
          <img
            className="d-block w-100"
            src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/28ce80d034b9c679.jpg?q=60"
            alt="Second slide"
          />
        </div>
        <div className="carousel-item">
          <img
            className="d-block w-100"
            src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/f2ffab1767893241.jpg?q=60"
            alt="Third slide"
          />
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-preva buttoncarousel"
        type="button"
        data-bs-target={`#${carouselId}`}
        data-bs-slide="prev"
      >
        &lt;
      </button>

      <button
        className="carousel-control-nextt buttoncarousel"
        type="button"
        data-bs-target={`#${carouselId}`}
        data-bs-slide="next"
      >
        &gt;
      </button>
    </div>
  );
};

export default Carsousle;
