import { useState } from "react";
import { useAuth } from "../../Components/useAuthHook";
import style from "../../CSS/UserOrder.module.css";
import { useGetOrdersForUserQuery } from "../../Graphql/Generated/GetOrdersForUser.generated";
import { PopUp } from "../../Components/PopUp";
import Rating from "../../Components/Rating";
import AddImages from "../../assets/add-images.svg";
import { useAddReviewMutation } from "../../Graphql/Generated/addReviewAsync.generated";
import { Formik } from "formik";
import { toast } from "react-toastify";

// Define the interface for Formik values
interface ProductReviewFormValues {
  Title: string;
  Description: string;
  Rating: number;
  UserId: number;
  ProductId: number;
  OrderItemId: number;
  Images: File[];
}

const Orders: React.FC = () => {
  const user = useAuth();
  const [showPopup, setShowPopup] = useState(false);

  // State to hold data of the specific item being reviewed
  const [selectedItem, setSelectedItem] = useState<{
    productId: number;
    orderItemId: number;
  } | null>(null);

  const { data } = useGetOrdersForUserQuery({
    variables: {
      UserId: Number(user?.user_id),
    },
    fetchPolicy: "network-only",
  });

  const [addReview] = useAddReviewMutation();

  function orderDeliverStatement(statusId: number | string): string {
    const id = Number(statusId);
    switch (id) {
      case 0: return "Payment Pending";
      case 1: return "Pending";
      case 2: return "Processing";
      case 3: return "Shipped";
      case 4: return "Delivered";
      case 5: return "Cancelled";
      case 6: return "Returned";
      default: return "Unknown Status";
    }
  }

  // Updated handler to capture WHICH item is being reviewed
  const handleReview = (productId: number, orderItemId: number) => {
    setSelectedItem({ productId, orderItemId });
    setShowPopup(true);
  };

  return (
    <div className={style.container}>
      <Formik
        enableReinitialize={true} // Important: Update form when selectedItem changes
        initialValues={{
          Title: "",
          Description: "",
          Rating: 0,
          UserId: Number(user?.user_id),
          ProductId: selectedItem?.productId || 0,
          OrderItemId: selectedItem?.orderItemId || 0,
          Images: [] as File[],
        } as ProductReviewFormValues}
        onSubmit={(values, { resetForm }) => {
          addReview({
            variables: {
              productReview: {
                title: values.Title,
                reviewDescription: values.Description,
                ratingValue: values.Rating,
                userId: values.UserId.toString(),
                productId: values.ProductId.toString(),
                orderItemId: values.OrderItemId.toString(),
                // Note: We do NOT send reviewImages here manually anymore.
                // The backend Resolver handles creating them from the 'files' argument.
              },
              // Pass the raw File objects here
              files: values.Images,
            },
            onCompleted: (data) => {
              console.log("Review added successfully:", data);
              toast.success("Review submitted successfully");
              setShowPopup(false);
              resetForm();
            },
            onError: (error) => {
              console.error("Error adding review:", error);
              toast.error("Failed to submit review");
            },
          });
        }}
      >
        {({ values, handleChange, setFieldValue, handleSubmit }) => (
          <PopUp display={showPopup} onClose={() => setShowPopup(false)}>
            <div className={style.reviewContainer}>
              <p>Review & Rating</p>

              {/* Connect Rating to Formik */}
              <Rating 
                value={values.Rating} 
                onChange={(newRating) => setFieldValue("Rating", newRating)} 
              />
              
              <div className={style.textContainer}>
                <textarea
                  name="Description"
                  placeholder="Write your review here..."
                  cols={70}
                  rows={6}
                  value={values.Description} // Fix: Bind to Formik value
                  onChange={handleChange}    // Fix: Bind to Formik change
                ></textarea>
                <br />
                <input 
                  type="text" 
                  id="title" 
                  name="Title" 
                  placeholder="Title" 
                  value={values.Title}       // Fix: Bind to Formik value
                  onChange={handleChange}    // Fix: Bind to Formik change
                />
                <br />

                <div>
                  <input
                    type="file"
                    id="imageUpload"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={(event) => {
                      if (event.currentTarget.files) {
                         // Fix: Set Formik value for files
                         setFieldValue("Images", Array.from(event.currentTarget.files));
                      }
                    }}
                  />
                  <label htmlFor="imageUpload" style={{ cursor: "pointer" }}>
                    <img
                      src={AddImages}
                      alt="Add Images"
                      width={35}
                      height={35}
                    />{" "}
                    Add Images ({values.Images.length})
                  </label>
                  <button 
                    className={style.AddReview} 
                    type="submit" 
                    onClick={() => handleSubmit()} // Fix: Trigger Formik submit
                  >
                    Add Review
                  </button>
                </div>
              </div>
            </div>
          </PopUp>
        )}
      </Formik>

      {data?.GetOrdersForUser.data && data?.GetOrdersForUser.data.length > 0 ? (
        data.GetOrdersForUser.data.map((order) => {
          return (
            <div className={style.orderContainer} key={order?.orderId}>
              <div className={style.product}>
                <div>
                  {order?.items.map((item) => (
                    <div className={style.productItem} key={item?.productId}>
                      <div>
                        <img
                          src={item?.imageBase64 || ""}
                          alt=""
                          width={80}
                          height={90}
                        />
                      </div>

                      <div className={style.productName}>
                        {item?.productName}
                      </div>

                      <div className={style.price}>₹{item.unitPrice}</div>

                      <div className={style.statusBox}>
                        {order.orderStatusId === 5 ? (
                          <>
                            <div className={style.statusRow}>
                              <div className={style.GreenDot}></div>
                              <span>Delivered on {order.orderDate}</span>
                            </div>
                            <p>Your item has been delivered.</p>
                            { 
                              <div
                              className={style.review}
                              // Fix: Pass specific IDs to the handler
                              onClick={() => handleReview(Number(item.productId), Number(item.orderItemId))}
                            >
                              Rate & Review Product ⭐☆☆☆☆
                            </div>
                            }
                          </>
                        ) : (
                          <>
                            <p>{orderDeliverStatement(order.orderStatusId)}</p>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <p>No orders found.</p>
      )}
    </div>
  );
};

export default Orders;