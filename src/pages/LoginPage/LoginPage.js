import React, { useRef, useEffect } from "react";
import { toast } from "react-toastify";
import styles from "./LoginPage.module.css";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userSelector } from "../../redux/reducers/authReducer.js";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase.js";

const LoginPage = () => {

  const emailRef = useRef();
  const passwordRef = useRef();

    // If user is authenticated redirect him to home page
     const user = useSelector(userSelector);
      const navigate = useNavigate();
      if(user){
        navigate("/");
             
      }

    // If some error occurs display the error


  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const emailVal = emailRef.current.value;
    const passwordVal = passwordRef.current.value;

    // Form validation
    if (emailVal === "" || passwordVal === "" || passwordVal.length < 6) {
      return toast.error("Please enter valid data!");
    }
    // write function here to login the user using redux

    try{
    const user = await signInWithEmailAndPassword(auth, emailVal, passwordVal);

    }catch(err){
      switch(err.code){
        case "auth/email-already-in-use":
          return toast.error(err.message);
        case "auth/invalid-email":
          return toast.error(err.message);
        case "auth/wrong-password":
          return toast.error(err.message);
        default:
          return toast.error(err.message);

        
      }
    }
  };

  return (
    <div className={styles.formContainer}>
      <form className={styles.form} onSubmit={onSubmitHandler}>
        <h2 className={styles.loginTitle}>Sign In</h2>
        <input
          type="email"
          name="email"
          ref={emailRef}
          className={styles.loginInput}
          placeholder="Enter Email"
        />
        <input
          type="password"
          name="password"
          ref={passwordRef}
          className={styles.loginInput}
          placeholder="Enter Password"
        />
        <button className={styles.loginBtn}>
          {"Sign In"}
          {/*loading ? "..." : "Sign In" */}
        </button>
        <NavLink
          to="/signup"
          style={{
            textDecoration: "none",
            color: "#224957",
            fontFamily: "Quicksand",
          }}
        >
          <p style={{ fontWeight: "600", margin: 0 }}>Or SignUp instead</p>
        </NavLink>
      </form>
    </div>
  );
};

export default LoginPage;
