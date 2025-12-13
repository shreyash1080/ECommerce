import React, { useEffect, useState } from "react";
import style from "../../CSS/Address.module.css";
import { useGetUserAddressesAsyncQuery } from "../../Graphql/Generated/getUserAddressesAsync.generated";
import { useAuth } from "../../Components/useAuthHook";
import { AddressFormValues } from "../../Types/AddressFormValues"
import { AddAddressForm } from "./AddAddressForm"; 

const Address: React.FC = () => {
  const [address, setAddress] = useState<AddressFormValues[]>([]);
  const user = useAuth();
  console.log("User in Address Component:", user);
  
  const { data, error, loading, refetch } = useGetUserAddressesAsyncQuery({
    variables: {
      UserId: Number(user?.user_id),
    },
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (data?.GetUserAddressesAsync?.data) {
      setAddress(data.GetUserAddressesAsync.data as AddressFormValues[]);
    }
  }, [data]);

  if (loading) return <p>Loading addresses...</p>;
  if (error) return <p>Error loading addresses: {error.message}</p>;

  return (
    <div className={style.addressContainer}>
      {address && address.length > 0 ? (
        <div>
          <p className={style.title}>Saved Addresses</p>
          <div>
            {address.map((addr) => (
              <div key={addr?.addressId} className={style.savedAddress}>
                <div className={style.name}>
                  <p>
                    {addr?.firstName} {addr?.lastName}
                  </p>
                  <p className={style.phone}>{addr?.phone}</p>
                </div>
                <p>
                  {addr?.addressLine1}, {addr?.addressLine2} , {addr?.city}
                </p>
                <p>
                  {addr?.state} - {addr?.postalCode}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <p className={style.title}>No saved addresses</p>
        </div>
      )}
      <h2 className={style.title}>Add New Address</h2>
      {address.length < 9 ? (
        <AddAddressForm onAddressAdded={refetch} />
      ) : (
        <p className={style.title}>
          You have reached the maximum limit of saved addresses.
        </p>
      )}
    </div>
  );
};

export default Address;