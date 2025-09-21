import React from "react";
import style from "../CSS/ProductDetailsPage.module.css";
import ProductClickDisplay from "./ProductClickDisaply";

// interface ProductDetailPageProps {
//   id: string;
//   title: string;
// }

const ProductDetailPage: React.FC = () => {
  return (
    <div className={style.productDetailPage}>

     <div className={style.productDetailPageFilter}>
      
     </div>

     <div className={style.productDetailsList}>
     <div className={style.filter}>

     </div>
      <div className={style.productDetailsListContainer}>
      <ProductClickDisplay />

      </div>
     </div>

    </div>
  )

}
export default ProductDetailPage;