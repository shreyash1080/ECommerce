import { toast } from "react-toastify";
import { useGetEcomAdminPromotionalContentsAsyncQuery } from "../Graphql/Generated/GetEcomAdminPromotionalContents.generated";
import style from "./Styles/GridFourItems.module.css";
import { useNavigate } from "react-router-dom";

interface GridFourItemsProps {
  displayLocation: string;
}

function GridFourItems({ displayLocation }: GridFourItemsProps) {
  const navigate = useNavigate();

  const { data, loading, error } = useGetEcomAdminPromotionalContentsAsyncQuery({
    variables: {
      displayLocation: displayLocation
    },
    fetchPolicy: "no-cache"
  });

  if (loading) {
    return <div>Loading..</div>;
  }

  if (error) {
    toast.error("Something went wrong");
    // FIX 1: You must return a component, null, or false.
    return <div>Error loading offers.</div>;
  }

  // Store the data in a cleaner variable
  const items = data?.GetEcomAdminPromotionalContentsAsync?.data;

  // FIX 2: Check for null or empty data and return a message.
  if (!items || items.length === 0) {
    return <div>No special offers available at this time.</div>;
  }

  function handleOnProductClick(category: string) {
   navigate(`/product/${category}`)
  }

  return (
    <div className={style.Container}>
      <span>Special Offers</span>
      <div className={style.GridContainer}>
        {/*
         * FIX 3: Dynamically map over the 'items' array.
         * This handles any number of items (0, 1, 4, etc.) without crashing.
        */}
        {items.map(item => (
          <div key={item?.id} className={style.subGrid} onClick={() => {handleOnProductClick(item?.category || "")}}>
            <img

              src={`data:${item?.mimeType};base64,${item?.imageData}`}
              alt={item?.category || "Promotion"} 
              width={200} height={200}
            />
          <div className={style.content}>
            <span>{item?.category}</span>
            <span className={style.promotionalType}>{item?.promotionalType}</span>
          </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GridFourItems;