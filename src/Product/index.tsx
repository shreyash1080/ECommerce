import React, { useEffect, useState } from "react";
import style from "../CSS/ProductDetailsPage.module.css";
import ProductClickDisplay from "./ProductClickDisaply";
import { useGetEcomProductsQuery } from "../Graphql/Query/getEcomProducts.generated";
import { useParams } from "react-router-dom";
import Pagination from "../Components/Common/Pagination";
import { useGetProductsWithFilterLazyQuery } from "../Graphql/Query/GetProductsWithFilter.generated";
import { useDebounce } from "../Utils/useDebounce";
const ProductDetailPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const { category } = useParams<{ category: string }>();
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10000);
  const MIN_GAP = 5;
  const [getProducts, { data, loading, error }] = useGetProductsWithFilterLazyQuery();

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), max - MIN_GAP);
    setMin(value);
  };
  
  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), min + MIN_GAP);
    setMax(value);
  };
  const debouncedMin = useDebounce(min, 700);
  const debouncedMax = useDebounce(max, 700);
  useEffect(() => {
    getProducts({
      variables: {
      page : currentPage,
      pageSize :20,//get 20 record only
      filter:{
        minPrice :debouncedMin ?? 0,
        maxPrice :debouncedMax,
        attributes :[],
      }
      },
    });
    
  }, [category, currentPage, getProducts,debouncedMin, debouncedMax]);

  const totalPages = data?.GetProductsWithFilterAsync?.data?.totalPages ?? 0;

  return (
    <div className={style.productDetailPage}>
      <div className={style.productDetailPageFilter}>
     
      <div className={style.priceRange} >
      <span>{min}</span> <div className={style.rangeContainer}>
      <input
            type="range"
            min={0}
            max={10000}
            value={min}
            onChange={handleMinChange}
            className={`${style.thumb} ${style.thumbLeft}`}
            />
          <input
            type="range"
            min={0}
            max={10000}
            value={max}
            onChange={handleMaxChange}
            className={`${style.thumb} ${style.thumbRight}`}
            /></div> <span>{max}</span>
        </div>
        <div>
          
        </div>
    </div>

      <div className={style.productDetailsList}>
        <div className={style.filter}></div>
        <div className={style.productDetailsListContainer}>
          {data &&
            data?.GetProductsWithFilterAsync?.data?.items.map((product: any,index) => {
              const hasImage =
                product?.productImages && product.productImages?.length > 0;
              const imageData = hasImage
                ? product?.productImages && product.productImages[0   ]?.imageData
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
                      ?
                        `data:${
                          product.productImages![0]?.mimeType
                        };base64,${imageData}`
                      : "/placeholder.png"
                  }
                />
              );
            })}
        </div>      

        <div>
        <Pagination 
        page={currentPage} 
        pageCount={totalPages} 
        onPageChange={(newPage) => setCurrentPage(newPage)} 
      />
        </div>

      </div>
      
      
      
      </div>
  );
};
export default ProductDetailPage;
