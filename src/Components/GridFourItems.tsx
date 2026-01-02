import { toast } from "react-toastify";
import { useGetEcomAdminPromotionalContentsAsyncQuery } from "../Graphql/Query/GetEcomAdminPromotionalContents.generated";
import style from "./Styles/GridFourItems.module.css";
import { useNavigate } from "react-router-dom";

interface GridFourItemsProps {
  displayLocation: string;
  title : string;
}

function GridFourItems({ displayLocation,title }: GridFourItemsProps) {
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
    return <div>Error loading offers.</div>;
  }

  const items = data?.GetEcomAdminPromotionalContentsAsync?.data;

  if (!items || items.length === 0) {
    return <div>No special offers available at this time.</div>;
  }

  function handleOnProductClick(category: string) {
   navigate(`/product/${category}`)
  }

  return (
    <div className={style.Container}>
      <span>{title}</span>
      <div className={style.GridContainer}>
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