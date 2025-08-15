import React from "react";
import "../Components/Styles/Carsousle.css";

interface ProductProps {
  id: string; // unique identifier for each product 
}

const Carsousle: React.FC<ProductProps> = ({ id }) => {
  const carouselId = `carousel-${id}`;

  return (
    <>
    </>
  )
  
};

export default Carsousle;
