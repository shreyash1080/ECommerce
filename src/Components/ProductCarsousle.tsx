import React from "react";
// Assuming component is in 'src/Components' and styles are in a subfolder.
import style from "./Styles/ProductCarsousle.module.css";
// Corrected path to go up from 'Components' to 'src' and then into 'generated'.
import { useGetEcomProductsQuery } from "../Graphql/Generated/getEcomProducts.generated";
// Assuming Product.tsx is a sibling component.
import CarsousleProduct from "./Product";

interface ProductCarsousleProps {
  id: string;
  title: string;
}

const ProductCarsousle: React.FC<ProductCarsousleProps> = ({ id, title }) => {
  const productCarouselId = `carousel-${id}`;
  var category = "Mobile";

  const { data, loading, error } = useGetEcomProductsQuery({
    variables: {
      category,
      limit: 10,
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
          // This is the corrected logic:
          // 1. Check if the productImages array exists and has at least one image.
          const hasImage = product?.productImages && product.productImages?.length > 0;
          // 2. If it does, get the imageData from the *first* image in the array.
          const imageData = hasImage ?product?.productImages && product.productImages[0]?.imageData : null;

          return (
            product && (
              <CarsousleProduct
                key={product.id}
                id={product.id || 0}
                image={
                  imageData
                    // 3. Use the extracted imageData string.
                    ? `data:image/jpeg;base64,${imageData}`
                    : "/placeholder.png" // Fallback if there is no image
                }
                title={product.name || ""}
                price={`$${product.price?.toFixed(2) || "0.00"}`}
                discount={product.discount ? product.discount : null} // Ensure discount is a number or null
              />
            )
          );
        })}
      </div>
    </div>
  );
};

export default ProductCarsousle;