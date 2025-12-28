import React, { useEffect, useState } from "react";
import style from "../CSS/ProductDetailsPage.module.css";
import ProductClickDisplay from "./ProductClickDisaply";
import { useParams } from "react-router-dom";
import Pagination from "../Components/Common/Pagination";
import { useGetProductsWithFilterLazyQuery } from "../Graphql/Query/GetProductsWithFilter.generated";
import { useDebounce } from "../Utils/useDebounce";
import CheckboxFilter from "../Components/Common/CheckboxFilter";
const ProductDetailPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState(0);

  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10000);

  const { category } = useParams<{ category: string }>();
  const MIN_GAP = 500;

  const [getProducts, { data, loading, error }] =
    useGetProductsWithFilterLazyQuery();

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), max - MIN_GAP);
    setMin(value);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), min + MIN_GAP);
    setMax(value);
  };
  const handleFilterChange = (key: string, newValues: string[]) => {
    setFilters((prev) => ({
      ...prev,
      [key]: newValues,
    }));
  };

  const debouncedMin = useDebounce(min, 700);
  const debouncedMax = useDebounce(max, 700);

  useEffect(() => {
    const activeAttributes = Object.entries(filters)
      .filter(([_, values]) => values.length > 0)
      .map(([key, val]) => ({ key, values: val }));
    getProducts({
      variables: {
        page: currentPage,
        pageSize: 20,
        filter: {
          minPrice: debouncedMin ?? 0,
          maxPrice: debouncedMax,
          attributes: activeAttributes,
          searchQuery: category ?? "",
        },
      },
    });
  }, [category, currentPage, getProducts, debouncedMin, debouncedMax, filters]);

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      ["sortBy"]: [sortBy.toString()],
    }));
  },[sortBy])

  const totalPages = data?.GetProductsWithFilterAsync?.data?.totalPages ?? 0;
  return (
    <div className={style.productDetailPage}>
      <div className={style.productDetailPageFilter}>
        <div className={style.priceRange}>
          <div className={style.priceRangeNumber}>
            <span>{min}</span>
          </div>
          <div className={style.rangeContainer}>
            <div className={style.sliderTrack}></div>

            <div
              className={style.sliderRange}
              style={{
                left: `${(min / 10000) * 100}%`,
                right: `${100 - (max / 10000) * 100}%`,
              }}
            ></div>

            <input
              type="range"
              min={0}
              max={10000}
              step={100}
              value={min}
              onChange={handleMinChange}
              className={`${style.thumb} ${style.thumbLeft}`}
            />

            <input
              type="range"
              min={0}
              max={10000}
              step={100}
              value={max}
              onChange={handleMaxChange}
              className={`${style.thumb} ${style.thumbRight}`}
            />
          </div>
          <div className={style.priceRangeNumber}>
            <span>{max}</span>
          </div>
          <div></div>
        </div>
        <div>
          <CheckboxFilter
            title="Discount"
            options={[
              { label: "70% or more", value: "70" },
              { label: "60% or more", value: "60" },
              { label: "50% or more", value: "50" },
              { label: "40% or more", value: "40" },
              { label: "30% or more", value: "30" },
            ]}
            selectedValues={filters["Discount"] || []}
            onChange={(newValues) => handleFilterChange("Discount", newValues)}
          />
          <CheckboxFilter
            title="Customer Ratings"
            options={[
              { label: "4★ & above", value: "4" },
              { label: "3★ & above", value: "3" },
            ]}
            selectedValues={filters["Rating"] || []}
            onChange={(newValues) => handleFilterChange("Rating", newValues)}
          />

          {/* BRAND FILTER  -- Get branch based on categord clicked-Pending
      Below is just Bogus dara*/}
          <CheckboxFilter
            title="Brand"
            options={[
              { label: "Nike", value: "Nike" },
              { label: "Adidas", value: "Adidas" },
            ]}
            selectedValues={filters["Brand"] || []}
            onChange={(newValues) => handleFilterChange("Brand", newValues)}
          />
          <CheckboxFilter
            title="Availability"
            options={[{ label: "Available", value: "Include Out Of Stock" }]}
            selectedValues={filters["Available"] || []}
            onChange={(newValues) => handleFilterChange("Available", newValues)}
          />
        </div>
        <div></div>
      </div>

      <div className={style.productDetailsList}>
        <div className={style.filter}>
             <div className={style.sortBy}>Sort By</div>
             <div className={sortBy === 1 ? style.sortByColor : style.RemovesortByColor}  onClick={ () => setSortBy(1)}>Relevance</div>
             <div className={sortBy === 2 ? style.sortByColor : style.RemovesortByColor}  onClick={ () => setSortBy(2)}>Popularity</div>
             <div className={sortBy === 3 ? style.sortByColor : style.RemovesortByColor}  onClick={ () => setSortBy(3)}>Price -- Low to High</div>
             <div className={sortBy === 4 ? style.sortByColor : style.RemovesortByColor}  onClick={ () => setSortBy(4)}>Price -- High to Low</div>  
             <div className={sortBy === 5 ? style.sortByColor : style.RemovesortByColor}  onClick={ () => setSortBy(5)}>Newest First</div>
          </div>

        <div className={style.productDetailsListContainer}>
          {data &&
            data?.GetProductsWithFilterAsync?.data?.items.map(
              (product: any, index) => {
                const hasImage =
                  product?.productImages && product.productImages?.length > 0;
                const imageData = hasImage
                  ? product?.productImages &&
                    product.productImages[0]?.imageData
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
                        ? `data:${
                            product.productImages![0]?.mimeType
                          };base64,${imageData}`
                        : "/placeholder.png"
                    }
                  />
                );
              }
            )}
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
