import React from "react";
import style from "../CSS/ProductDetailsPage.module.css";
import ProductClickDisplay from "./ProductClickDisaply";
import { useGetEcomProductsQuery } from "../Graphql/Generated/getEcomProducts.generated";
import { useParams } from "react-router-dom";

const ProductDetailPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const { data, loading, error } = useGetEcomProductsQuery({
    variables: {
      category: category ? [category] : [], // Ensure category is an array of strings
      limit: 100,
    },
    fetchPolicy: "no-cache",
  });

  return (
    <div className={style.productDetailPage}>
      <div className={style.productDetailPageFilter}></div>

      <div className={style.productDetailsList}>
        <div className={style.filter}></div>
        <div className={style.productDetailsListContainer}>
          {data &&
            data?.GetEcomProductsAsync.data?.map((product: any) => {
              const hasImage =
                product?.productImages && product.productImages?.length > 0;
              const imageData = hasImage
                ? product?.productImages && product.productImages[0]?.imageData
                : null;
              return (
                <ProductClickDisplay
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  createdAt={product.createdAt}
                  description={product.description}
                  stock={product.stock}
                  isAvailable={product.isAvailable}
                  category={product.category}
                  discount={product.discount}
                  image={
                    imageData
                      ? // 3. Use the extracted imageData string. 'product.productImages' is checked for null/undefined by 'hasImage'
                        `data:${
                          product.productImages![0]?.mimeType
                        };base64,${imageData}`
                      : "/placeholder.png"
                  }
                />
              );
            })}
        </div>
      </div>
    </div>
  );
};
export default ProductDetailPage;
