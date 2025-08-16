import { ErrorMessage, Field, Form, Formik } from "formik";
import { FC } from "react";
import * as Yup from "yup";
import styles from "../../CSS/Login.module.css";
import { Link, useNavigate } from "react-router-dom";
import { useGetUserLoginLazyQuery } from "../../Graphql/Generated/getUserLogin.generated";
import { toast } from "react-toastify";

const Login: FC = () => {
  const validationSchema = Yup.object().shape({
    emailId: Yup.string().email("Invalid email address").required("Email is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),
  });

  const initialValues = {
    emailId: "",
    password: "",
  };

  const [loginUser, { data, loading, error }] = useGetUserLoginLazyQuery({
    fetchPolicy: "no-cache", // Ensures data isn't cached
  });

  const navigate = useNavigate();

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        loginUser({
          variables: {
            email: values.emailId,
            password: values.password,
          },
          onCompleted: (data) => {
         if(data?.GetUserLoginAsync == "Invalid credentials")
         {
          toast.error(data?.GetUserLoginAsync);
         }
          else{
            toast.success("Login successful");
            localStorage.setItem("token", data?.GetUserLoginAsync);
            localStorage.setItem("isLoggedIn", "True");
            navigate("/");
          }
          }
        });
      }}     
    >
      {() => (
        <Form className={styles.FormTopStyle}>
          <h1 className={styles.heading}>Login</h1>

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

          <button type="submit" className={styles.button}>
            Login
          </button>
          <h6>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </h6>
        </Form>
      )}
    </Formik>
  );
};

export default Login;
