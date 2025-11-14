import { ErrorMessage, Field, Form, Formik } from "formik";
import { FC } from "react";
import * as Yup from "yup";
import styles from "../../CSS/Login.module.css";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAddEcomUserMutation } from "../../Graphql/Generated/addUserMutation.generated";


const SignUp: FC = () => {
  const validationSchema = Yup.object().shape({
    emailId: Yup.string().email("Invalid email address").required("Email is required"),
    firstName: Yup.string()
      .min(2, "First name must be at least 2 characters")
      .required("First name is required"),
    lastName: Yup.string()
      .min(2, "Last name must be at least 2 characters")
      .required("Last name is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm password is required"),
  });

  const initialValues = {
    emailId: "",
    firstName: "",
    lastName: "",
    password: "",
    confirmPassword: "",
  };
  const navigate = useNavigate();

  const [addUserDetails] = useAddEcomUserMutation({
    onCompleted: () => {
      toast.success("User Added successfully, Please login to continue.");
      navigate("/login");
    },
    onError: (error) => {
      toast.error(`Errort: ${error}`);
    },
  });

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        addUserDetails({
          variables: {
           EcomUser:{
              email: values.emailId,
              firstName: values.firstName,
              lastName: values.lastName,
              password: values.password,
              phoneNumber: "",
              role: "Customer"
           }
          },
        },);

      }}
    >
      {() => (
        <Form className={styles.FormTopStyle}>
          <h1 className={styles.heading}>Sign Up</h1>

          <div className={styles.labelInputDiv}>
            <label htmlFor="emailId">Email</label>
            <Field
              type="email"
              id="emailId"
              name="emailId"
              placeholder="Enter Email Id"
              className={styles.inputField}
            />
            <ErrorMessage name="emailId" component="div" className={styles.Error} />
          </div>

          <div className={styles.labelInputDiv}>
            <label htmlFor="firstName">First Name</label>
            <Field
              type="text"
              id="firstName"
              name="firstName"
              placeholder="Enter First Name"
              className={styles.inputField}
            />
            <ErrorMessage name="firstName" component="div" className={styles.Error} />
          </div>

          <div className={styles.labelInputDiv}>
            <label htmlFor="lastName">Last Name</label>
            <Field
              type="text"
              id="lastName"
              name="lastName"
              placeholder="Enter Last Name"
              className={styles.inputField}
            />
            <ErrorMessage name="lastName" component="div" className={styles.Error} />
          </div>

          <div className={styles.labelInputDiv}>
            <label htmlFor="password">Password</label>
            <Field
              type="password"
              id="password"
              name="password"
              placeholder="Enter Password"
              className={styles.inputField}
            />
            <ErrorMessage name="password" component="div" className={styles.Error} />
          </div>

          <div className={styles.labelInputDiv}>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <Field
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Enter Confirm Password"
              className={styles.inputField}
            />
            <ErrorMessage
              name="confirmPassword"
              component="div"
              className={styles.Error}
            />
          </div>

          <button type="submit" className={styles.button}>
            Sign Up
          </button>
          <h6 >Already have Account? <Link to="/login"><span>Sign In</span></Link></h6>
        </Form>
      )}
    </Formik>
  );
};

export default SignUp;

