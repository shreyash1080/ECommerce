import React from "react";
import style from "./Styles/ProductCarsousle.module.css";
import { useGetEcomProductsQuery } from "../Graphql/Generated/getEcomProducts.generated";
import CarsousleProduct from "./CarsousleProduct";
import { useNavigate } from "react-router-dom";


interface ProductCarsousleProps {
  id: string;
  title: string;
  categories : string[];
  limit:number;
  displayStyle:string;
}

const ProductCarsousle: React.FC<ProductCarsousleProps> = ({ id, title,categories,limit,displayStyle }) => {
  const navigate = useNavigate();
  const productCarouselId = `carousel-${id}`;

  const { data, loading, error } = useGetEcomProductsQuery({
    variables: {
      category : categories,
      limit: limit,
    },
    fetchPolicy: "no-cache",
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;


  return (
    <div id={productCarouselId} className={style.productCarousel}>
      <h1 className={style.carouselTitle}>{title}</h1>
      <div className={style.productList}>
        {data?.GetEcomProductsAsync.data?.map((product) => {
          const hasImage = product?.productImages && product.productImages?.length > 0;
          const imageData = hasImage ?product?.productImages && product.productImages[0]?.imageData : null;
          //When prodct diapl page is created pass od display on prodcut special to that product page
          const handleOnProductClick = (category: string,productId:number): void => {
            if(displayStyle !== "Products")
           {
            navigate(`/product/${category}`)
           }
           else{
            navigate(`/viewProduct/${productId}`)
           }
         };
console.log("Product in carousel:", product);
          return (
            product  && (
              <CarsousleProduct
                key={product.id}
                id={product.id || 0}
                image={
                  imageData
                    // 3. Use the extracted imageData string. 'product.productImages' is checked for null/undefined by 'hasImage'
                    ? `data:${product.productImages![0]?.mimeType};base64,${imageData}`
                    : "/placeholder.png" // Fallback if there is no image
                }
                title={product.name || ""}
                price={`${product.price?.toFixed(2) || "0.00"}`}
                discount={product.discount ? product.discount : null}
                onClick={() => handleOnProductClick(product.category || "",product.id || 0)} 
                displayStyle={displayStyle}
              />
            )
          );
        })}
      </div>
    </div>
  );
};

export default ProductCarsousle;