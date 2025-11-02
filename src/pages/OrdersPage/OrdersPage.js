import React, { useState, useEffect } from "react";
import Loader from "../../components/UI/Loader/Loader";
import styles from "./OrdersPage.module.css";
import OrderTable from "../../components/OrderTable/OrderTable";
import { useSelector, useDispatch } from "react-redux";
import { initializeOrders } from "../../redux/reducers/orderReducer.js";


const OrdersPage = () => {
  const [loading, setLoading] = useState(false);
  const uid = useSelector((state)=> state.auth.user?.uid);
  const dispatch = useDispatch();

  // Fetch user orders from firestore

  const orders = useSelector((state)=>state.orders.orders);

  useEffect(()=>{

    dispatch(initializeOrders(uid));

  }, []);
 
  if (loading) {
    return <Loader />;
  }

  if (loading && !!orders.length)
    return <h1 style={{ textAlign: "center" }}>No Orders Found!</h1>;

  return (
    <div className={styles.ordersContainer}>
      <h1>Your Orders</h1>
      {orders.map((order, idx) => {
        return <OrderTable order={order.products} date={order.date} key={idx} />;
      })}
    </div>
  );
};

export default OrdersPage;
