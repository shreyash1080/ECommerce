import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import style from "../CSS/ViewProduct.module.css";
import { useGetEcomProductByIdAsyncQuery } from "../Graphql/Query/getEcomProductById.generated";
import { toast } from "react-toastify";
import CartIcon from "../assets/reshot-icon-cart-3P7KLNBVUE.svg";
import { useDispatch } from "react-redux";
import Bolt from "../assets/icons8-lightning-bolt-48.png";
import AvailableOffers from "../Components/Offer/AvailableOffers";
import {  AppDispatch } from "../ReduxStore/store";
import { addToCart } from "../ReduxStore/cartSlice";
import ProductReview from "../Components/Offer/ProductReview";
import ProductAttributeDisplay from "../Components/ProductAttributeDisplay";

const ViewProduct = () => {
  const { productId } = useParams<{ productId: string }>();
  const [imageData, setImageData] = useState<string | null>(null);
  const [discountText, setDiscountText] = useState<number>(0);
  const [priceText, setPriceText] = useState<number>(0);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { data, loading, error } = useGetEcomProductByIdAsyncQuery({
    variables: { productId: parseInt(productId || "") },
    fetchPolicy: "no-cache",
  });

  useEffect(() => {
    if (data?.GetEcomProductByIdAsync?.data?.productImages?.length) {
      const firstImage = data.GetEcomProductByIdAsync.data.productImages[0];
      setImageData(
        `data:${firstImage.mimeType};base64,${firstImage.imageData}`
      );
    }
  }, [data]);
  useEffect(() => {
    if (data?.GetEcomProductByIdAsync?.data?.discount) {
      setDiscountText(data?.GetEcomProductByIdAsync?.data?.discount);
    } else {
      setDiscountText(0);
    }
    if (data?.GetEcomProductByIdAsync?.data?.price) {
      setPriceText(
        data?.GetEcomProductByIdAsync?.data?.price -
          (data?.GetEcomProductByIdAsync?.data?.price *
            (data?.GetEcomProductByIdAsync?.data?.discount || 0)) /
            100
      );
    } else {
      setPriceText(0);
    }
  }, [data?.GetEcomProductByIdAsync?.data?.discount]);
  const product = data?.GetEcomProductByIdAsync?.data;

  if (error) {
    console.error("Error fetching product details:", error);
    toast.error("Something went wrong, please refresh the page");
  }

  if (loading) {
    return <div>Loading Page Layout...</div>;
  }

  const handleClickOnImage = (index: number) => {
    const selectedImage = product?.productImages?.[index];
    if (selectedImage) {
      setImageData(
        `data:${selectedImage.mimeType};base64,${selectedImage.imageData}`
      );
    }
  };
  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product?.id?.toString() || "",
        name: product?.name,
        price: product?.price,
        description: product?.description || undefined,
        category: product?.category || undefined,
        image:
          product?.productImages && product?.productImages.length > 0
            ? `data:${product.productImages[0].mimeType};base64,${product.productImages[0].imageData}`
            : undefined,
        quantity: 1,
        discount: product?.discount,
        seller: product?.supplier ?? "SAC",
      })
    );
    navigate("/Cart");
  };
  const allAttributes = product?.productAttributes || [];
  

  return (
    <div className={style.viewProduct}>
      {data?.GetEcomProductByIdAsync?.data && (
        <>
          <div className={style.viewImagesThumnail}>
            {product?.productImages?.map((img, index) => (
              <div
                key={index}
                className={style.viewImagesColumns}
                onClick={() => handleClickOnImage(index)}
              >
                <img
                  src={
                    img
                      ? `data:${img.mimeType};base64,${img.imageData}`
                      : "/placeholder.png"
                  }
                  alt={`Thumbnail ${index + 1}`}
                />
              </div>
            ))}
          </div>

          <div className={style.viewProductLeft}>
            <div className={style.viewProductImage}>
              <img src={imageData || "/placeholder.png"} alt="Product" />
            </div>
            <div className={style.addButton}>
              <button
                className={style.addToCartProductButton}
                onClick={handleAddToCart}
              >
                <img src={CartIcon} alt="" width={24} height={24} /> Add to Cart
              </button>
              <button className={style.buyNowProductButton}
               onClick={handleAddToCart}
               >
                <img src={Bolt} alt="" width={24} height={24} /> Buy Now
              </button>
            </div>
          </div>

          <div className={style.viewProductRight}>
            <div className={style.viewProductRightDetails}>
              <h1>{product?.name}</h1>
              <h3>{product?.description}</h3>
            </div>
            <div className={style.viewProductRightPrice}>
              <span className={style.specialPrice}>Special Price</span>
              <div className={style.priceDetails}>
                <h2>₹{Math.round(priceText)}</h2>
                <h3 className={style.originalPrice}>₹{product?.price}</h3>
                <span className={style.discount}>{discountText}% off</span>
              </div>
            </div>
            <ProductAttributeDisplay 
           attributes={product?.productAttributes} 
        />
            {/* Available Offers Compnent */}
            <div className={style.availableOffers}>
              <AvailableOffers />
            </div>

            {/* Product Review Compnent */}
            <div className={style.productReview}>
               <ProductReview />
            </div>
         
          </div>
        </>
      )}
    </div>
  );
};

export default ViewProduct;
