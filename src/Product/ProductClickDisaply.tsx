import React, { useEffect, useState } from "react";
import  style  from "../CSS/ProductClickDisplay.module.css";

interface ProductClickDisplayProps {
    id ?: string;
    name ?: string;
    price ?: number;
    createdAt ?: string;
    description ?: string;
    stock ?: number;
    isAvailable ?: boolean;
    category  ?: string;   
    discount ?: number;
    supplier ?: string;
    skuID ?: string;
}
const ProductClickDisplay: React.FC<ProductClickDisplayProps> = (
    { id, name, price, createdAt, description, stock, isAvailable, category, discount, supplier, skuID }
) => {
    const [discountText,setDiscountText] = useState<number>(0);
    const [priceText,setPriceText] = useState<number>(0);
    useEffect(() => {
        if (discount) {
            setDiscountText(discount);
        } else {
            setDiscountText(0);
        }
        if (price) {
            setPriceText(price - (price * (discount || 0) / 100));
        } else {
            setPriceText(0);
        }
    }, [discount]);
  return (
    <div className={style.CartMain}>
    <div className={style.CartImage}>
     <img src="https://rukminim2.flixcart.com/image/612/612/xif0q/watch/o/7/m/1-basic-analog-watch-provogue-men-original-imahex9jhf4pcxg4.jpeg?q=70" alt=""/>
    </div>
    <div className={style.CartDetails}>
        <h3>Watch it</h3>
        <p>Premium Watch & Sunglasses..</p>
       <div className={style.CartPrice}> 
        <h2>{priceText}</h2>
        <span className={style.originalPrice}>{price}</span>    
        <span className={style.CartDiscount}>{discountText}% off</span>
       </div>
       <span className={style.OfferSentence}>Hot Deal</span>{/*Add from BE Calculate sentece*/}
    </div>
   </div>
  );
};
export default ProductClickDisplay;