import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import style from "../../CSS/Address.module.css";
import { States } from "../../Utils/States";
import { useAddAddressMutation } from "../../Graphql/Generated/addAddressAsync.generated";
import { useGetUserAddressesAsyncQuery } from "../../Graphql/Generated/getUserAddressesAsync.generated";
import { toast } from "react-toastify";
import { useAuth } from "../../Components/useAuthHook";

interface AddressFormValues {
  addressId?: number | null;
  orderId: number | null;
  userId: number | null;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
}
const Address: React.FC = () => {
  const initialValues: AddressFormValues = {
    addressId: null,
    orderId: null,
    userId: null,
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  };

  const [address,setAddress] = useState<AddressFormValues[]>();
  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone number is required"),
  });
const userId = useAuth();
const {data,error,loading,refetch} = useGetUserAddressesAsyncQuery({
   variables :{
    UserId : userId
   },
    fetchPolicy: "network-only"
})
useEffect(()=>{
  if(data){
    setAddress(data.GetUserAddressesAsync.data as [])
  }
},[data])
const [AddAddress] = useAddAddressMutation();
  const handleSubmit = async (values: typeof initialValues, { setSubmitting }: any) => {
  try {
    await AddAddress({
      variables: {
        address: {
          userId: userId?.toString() || "",
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          phone: values.phone,
          addressLine1: values.addressLine1,
          addressLine2: values.addressLine2 || "",
          city: values.city,
          state: values.state,
          postalCode: values.postalCode,
        },
      },
      onCompleted: async () => {
        toast.success("Address added successfully");
        await refetch();
      }
    });
  } catch (error: any) {
    toast.error(`Error adding address: ${error.message}`);
  } finally {
    setSubmitting(false);
  }
};


  return (
    <div className={style.addressContainer}>
      { address ? (
        <div>
        <p className={style.title}>Saves Addresses</p>
        <div>
{
  address?.map((address)=>(
    <div key={address?.addressId} className={style.savedAddress}>
      <div className={style.name}>
        <p>{address?.firstName} {address?.lastName}</p>
        <p className={style.phone}>{address?.phone}</p>
      </div>
      <p>{address?.addressLine1}, {address?.addressLine2} , {address?.city}</p>
      <p>{address?.state} - {address?.postalCode}</p>
    </div>
  ))
}
        </div>
  </div>
      ) : <div><p className={style.title}>No saved addresses</p></div>}
      <h2 className={style.title}>Add New Address</h2>
      {address?.length! < 5 ? (<Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className={style.form}>
            <div className={style.itemContainer}>
              <div className={style.formGroup}>
                <Field
                  name="firstName"
                  type="text"
                  className={style.inputField}
                  placeholder="First Name"
                />
                <ErrorMessage
                  name="firstName"
                  component="div"
                  className={style.error}
                />
              </div>

              <div className={style.formGroup}>
                <Field
                  name="lastName"
                  type="text"
                  className={style.inputField}
                  placeholder="Last Name"
                />
                <ErrorMessage
                  name="lastName"
                  component="div"
                  className={style.error}
                />
              </div>
            </div>

            <div className={style.itemContainer}>
              <div className={style.formGroup}>
                <Field
                  name="phone"
                  type="text"
                  className={style.inputField}
                  placeholder="Enter 10-digit phone number"
                />
                <ErrorMessage
                  name="phone"
                  component="div"
                  className={style.error}
                />
              </div>

              <div className={style.formGroup}>
                <Field
                  name="email"
                  type="email"
                  className={style.inputField}
                  placeholder="Email"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className={style.error}
                />
              </div>
            </div>

            <div className={style.itemContainer}>
              <div className={style.formGroup}>
                <Field
                  name="postalCode"
                  type="text"
                  className={style.inputField}
                  placeholder="Pincode (6 digits)"
                />
                <ErrorMessage
                  name="postalCode"
                  component="div"
                  className={style.error}
                />
              </div>

              <div className={style.formGroup}>
                <Field
                  name="city"
                  type="text"
                  className={style.inputField}
                  placeholder="City"
                />
                <ErrorMessage
                  name="city"
                  component="div"
                  className={style.error}
                />
              </div>
            </div>

            <div className={style.itemContainer}>
              <div className={style.formGroup}>
                <Field
                  name="addressLine1"
                  type="text"
                  className={style.inputField}
                  placeholder="Address Line 1"
                />
                <ErrorMessage
                  name="addressLine1"
                  component="div"
                  className={style.error}
                />
              </div>

              <div className={style.formGroup}>
                <Field
                  name="addressLine2"
                  type="text"
                  className={style.inputField}
                  placeholder="Address Line 2 (Optional)"
                />
              </div>
            </div>
            {/* State & Country */}
            <div className={style.itemContainer}>
              <div className={style.formGroup}>
                <Field
                  name="state"
                  as="select"
                  className={style.inputField}
                >
                  <option disabled value="">
                    Select State
                  </option>
                  {States.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name="state"
                  component="div"
                  className={style.error}
                />
              </div>

              <div className={style.formGroup}>
                <Field
                  name="country"
                  type="text"
                  className={style.inputField}
                  placeholder="Country"
                  disabled
                />
              </div>
            </div>

            <button
              type="submit"
              className={style.submitButton}
              disabled={isSubmitting}
              onClick={() => handleSubmit}
            >
              {isSubmitting ? "Submitting..." : "Save Address"}
            </button>
          </Form>
        )}
      </Formik>) : (<p className={style.title}>You have reached the maximum limit of saved addresses.</p>)}
    </div>
  );
};

export default Address;