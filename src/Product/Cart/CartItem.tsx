import style from "../../CSS/cartItem.module.css";
import {
  addToCart,
  decreaseQuantity,
  removeItemFormCart,
} from "../../ReduxStore/cartSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../ReduxStore/store";

function CartItem({ cartItems }: any) {
  const dispatch = useDispatch<AppDispatch>();
  const discountedPrice =
    cartItems?.price - (cartItems?.price * (cartItems?.discount || 0)) / 100;

  return (
    <div className={style.cartItemContainer}>
      <div className={style.productLeft}>
        <img
          src={cartItems.image}
          alt={cartItems.name}
          width={120}
          height={120}
        />
        <div>
          <div className={style.quantityControl}>
            <button onClick={() => dispatch(decreaseQuantity(cartItems.id))}>
              -
            </button>
            <span>{cartItems.quantity}</span>
            <button
              onClick={() => dispatch(addToCart({ ...cartItems, quantity: 1 }))}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className={style.productDetails}>
        <h2>{cartItems.name}</h2>
        <p>{cartItems.description.length > 100 ? cartItems.description.slice(0, 100) + "..." : cartItems.description}</p>
        <p>Seller: {cartItems.seller}</p>
        <div className={style.viewProductRightPrice}>
          <div className={style.priceDetails}>
            <h2>₹{Math.round(discountedPrice)}</h2>
            <h3 className={style.originalPrice}>₹{cartItems.price}</h3>
            <span className={style.discount}>{cartItems.discount}% off</span>
            <button
              className={style.deleteButton}
              onClick={() => dispatch(removeItemFormCart(cartItems.id))}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
