import { useAuth } from "../../Components/useAuthHook";
import style from "../../CSS/UserOrder.module.css";
import { useGetOrdersForUserQuery } from "../../Graphql/Generated/GetOrdersForUser.generated";

const Orders: React.FC = () => {
    const user = useAuth();

    const { data, loading, error } = useGetOrdersForUserQuery({
        variables:{
            UserId: Number(user?.user_id)
        },
        fetchPolicy: "network-only"
    })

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
    
    return (
        <div className={style.container}>
           {
          
            data?.GetOrdersForUser.data && data?.GetOrdersForUser.data.length > 0 ? (

                data.GetOrdersForUser.data.map((order) =>{
                    return (
                        <div className={style.orderContainer}>
                            <div className={style.product}>

                                <div>
                                {order?.items.map((item) => (
    <div className={style.productItem} key={item?.productId}>
        
        <div>
            <img src={item?.imageBase64 || ""} alt="" width={80} height={90} />
        </div>

        <div className={style.productName}>
            {item?.productName}
        </div>

        <div className={style.price}>
            ₹{item.unitPrice}
        </div>

        <div className={style.statusBox}>
            {order.orderStatusId === 5 ? (
                <>
                    <div className={style.statusRow}>
                        <div className={style.GreenDot}></div>
                        <span>Delivered on {order.orderDate}</span>
                    </div>
                    <p>Your item has been delivered.</p>
                    <div className={style.review}>Rate & Review Product ⭐☆☆☆☆</div>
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
                    )
                })
                  )  : (
                    <p>No orders found.</p>
                  )
                  
            
           }
        </div>
    )
}

export default Orders;