import React from "react";
import style from "./Styles/Product.module.css";
import { roundToNearest10 } from "../Utils/priceUtils";

interface ProductProps {
  id: number | null;
  image: string; // fix: image should be string, not ReactNode
  title: string;
  price: string;
  discount : number | null; // fix: discount should be number or null
  displayStyle?: string; // optional, if you want to use it for styling
  onClick?: (id : number | null) => void; 
  category?: string; // optional, if you want to use it for category display
}

const CarsousleProduct: React.FC<ProductProps> = ({ id, image, title, price ,discount,onClick, displayStyle,category}) => {
  return (
    <div className={style.productBox}
    onClick={() => onClick && onClick(id)}>
      <div className={style.productImage}>
        <img
          src={image || "/placeholder.png"} // fallback if no image
          alt={title}
          className={style.productImg}
        />
      </div>
      {displayStyle == "Products"  ? 
      <div>
        <h2 className={style.productTitle}>{title.length > 16 ? title.slice(0, 16) + "..." : title}</h2>
      
       <h3 className={style.productPrice}>
        &#8377;{price}
        {discount && (
        <span className={style.discount}> {discount}% off</span>
        )}
        </h3> 
      </div>
:
<div>
<div className="category-card">
 <p className="category-name">{category}</p>
        <p className="category-tagline">Up to {roundToNearest10(discount ?? 0)}% off</p>
    </div>
</div>
}
    </div>
  );
};

export default CarsousleProduct;
