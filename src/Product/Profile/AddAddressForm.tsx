import React from "react";
import { Tooltip } from "@mui/material";
import { Formik, Form, Field, ErrorMessage } from "formik";
import style from "../../CSS/Address.module.css";
import { States } from "../../Utils/States";
import { useAddAddressMutation } from "../../Graphql/Generated/addAddressAsync.generated";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { useAuth } from "../../Components/useAuthHook";
import { AddressFormValues } from "../../Types/AddressFormValues"

interface AddAddressFormProps {
  onAddressAdded?: () => void; // A function to call when an address is added
}


export const AddAddressForm: React.FC<AddAddressFormProps> = ({
  onAddressAdded,
}) => {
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

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone number is required"),
    addressLine1: Yup.string().required("Address is required"),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    postalCode: Yup.string()
      .matches(/^[0-9]{6}$/, "Pincode must be 6 digits")
      .required("Pincode is required"),
  });

  const userId = useAuth();
  const [AddAddress] = useAddAddressMutation();

  const handleSubmit = async (
    values: AddressFormValues,
    { setSubmitting }: any
  ) => {
    if (!userId) {
      toast.error("You must be logged in to add an address.");
      setSubmitting(false);
      return;
    }

    AddAddress({
      variables: {
        address: {
          userId: userId.toString(), 
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          phone: values.phone,
          addressLine1: values.addressLine1,
          addressLine2: values.addressLine2 || null,
          city: values.city,
          state: values.state,
          postalCode: values.postalCode,
        },
      },
      onCompleted: () => {
        toast.success("Address added successfully");
        setSubmitting(false);
        if (onAddressAdded) onAddressAdded();
      },
      onError: (error) => {
        toast.error(`Error adding address:`);
        setSubmitting(false);
      },
    });
  };

  return (
    <div>
      <Formik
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

            <div className={style.itemContainer}>
              <div className={style.formGroup}>
                <Field name="state" as="select" className={style.inputField}>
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
            <Tooltip title="Add Address" placement="top">
              <button
                type="submit"
                className={style.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Save Address"}
              </button>
            </Tooltip>
          </Form>
        )}
      </Formik>
    </div>
  );
};
