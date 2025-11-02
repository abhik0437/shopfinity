import React, { useEffect, useState } from "react";
import Loader from "../../components/UI/Loader/Loader";
import ProductList from "../../components/Product/ProductList/ProductList";
import styles from "./CartPage.module.css";
import { useSelector, useDispatch } from "react-redux";
import {doc, setDoc ,getDoc} from "firebase/firestore";
import { db } from "../../config/firebase.js";
import { cartActions, setCart } from "../../redux/reducers/cartReducer.js";
import { useNavigate } from "react-router-dom";


const CartPage = () => {

  // Fetch all cart products for the user
  const cart = useSelector((state)=> state.cart);
  //fetch user Id
    const uid = useSelector(state=> state.auth.user.uid);

    const navigate = useNavigate();


  const cartProducts = [...cart?.products];

  const dispatch = useDispatch();

  const [purchasing, setPurchasing] = useState(false);

  //caculate total price of cart
  let  totalPriceOfCart = 0;
  if(cartProducts.length>0){
  for(let product of cartProducts){
    totalPriceOfCart += product.price * product.quantity;
  }
}

  const purchaseProductsHandler = async () => {
    // Write code to purchase the item present in the cart
    // Redirect the user to orders page after successful purchase
    // Clear the item present in the cart after successful purchase

    setPurchasing(true);

    //set orders on firebase
    const orderRef = doc(db, "usersOrders", uid);
    const ordersSnap = await getDoc(orderRef);

    if(ordersSnap.exists()){
      const ordersObj = ordersSnap.data();
      ordersObj.orders.push({
        products: cartProducts,
        date: new Date().toISOString()
      });

      await setDoc(orderRef, ordersObj);
        
    }else{
      const newOrderObj= {
        orders:[]
      };
      const ordersData = {
        products: cartProducts,
        date: new Date().toISOString()
      };

      newOrderObj.orders.push(ordersData);

      await setDoc(orderRef, newOrderObj);


    }

    //clear the cart
    
    const {addCart} = cartActions;
    dispatch(setCart({newCart: {products: []}, uid}));

    //redirect user to orders page

    setPurchasing(false);
    
    navigate("/myorders");




    

  };


  // if (loading) return <Loader />;

  return (
    <div className={styles.cartPageContainer}>
      {/*cartProduct here is the array of item present in the cart for the user yu can change this as per your need */}
      {!!cartProducts?.length && (
        <aside className={styles.totalPrice}>
          <p>TotalPrice:- ₹{totalPriceOfCart}/-</p>
          <button
            className={styles.purchaseBtn}
            onClick={()=> {purchaseProductsHandler()}}
          >
            {purchasing ? "Purchasing" : "Purchase"}
          </button>
        </aside>
      )}
      {!!cartProducts?.length ? (
        <ProductList  products={cartProducts} onCart={true}/>
      ) : (
        <h1>Cart is Empty!</h1>
      )}
    </div>
  );
};

export default CartPage;
