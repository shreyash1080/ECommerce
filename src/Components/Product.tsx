import React from "react";
import style from "./Styles/Product.module.css";

interface ProductProps {
  id: number | null;
  image: string; // fix: image should be string, not ReactNode
  title: string;
  price: string;
}

const CarsousleProduct: React.FC<ProductProps> = ({ id, image, title, price }) => {
  return (
    <div className={style.productBox}>
      <div className={style.productImage}>
        <img
          src={image || "/placeholder.png"} // fallback if no image
          alt={title}
          className={style.productImg}
        />
      </div>
      <div>
        <h2 className={style.productTitle}>{title.length > 16 ? title.slice(0, 16) + "..." : title}</h2>
        <h3 className={style.productPrice}>{price}</h3>
      </div>
    </div>
  );
};

export default CarsousleProduct;
