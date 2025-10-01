import React, { useEffect, useState } from "react";
import  style  from "../CSS/ProductClickDisplay.module.css";
import { useNavigate } from "react-router-dom";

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
    image ?: string;
}
const ProductClickDisplay: React.FC<ProductClickDisplayProps> = (
    { id, name, price, createdAt, image,description, stock, isAvailable, category, discount, supplier, skuID }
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
    function handleOnProductClick(productId: string | undefined): void {
        // if (productId) {
        //     navigate(`/viewProduct/${productId}`); // Navigate relative to the current path
        //   }
        if (productId) {
            // This will open /viewProduct/some-id in a new tab
            window.open(`/viewProduct/${productId}`, '_blank');
          }
    }

  return (
    <div className={style.CartMain} onClick={() => handleOnProductClick(id)}>
    <div className={style.CartImage}>
     <img src={image} alt={name}/>
    </div>
    <div className={style.CartDetails}>
        <h3>{name}</h3>
        <p>{description}</p>
       <div className={style.CartPrice}> 
        <h2>₹{Math.round(priceText)}</h2>
        <span className={style.originalPrice}>₹{price}</span>    
        <span className={style.CartDiscount}>{discountText}% off</span>
       </div>
       {discountText > 50 && (
        <span className={style.OfferSentence}>Hot Deal</span>
      )}
    </div>
   </div>
  );
};
export default ProductClickDisplay;