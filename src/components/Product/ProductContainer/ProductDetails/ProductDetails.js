import React, { useState } from "react";
import styles from "./ProductDetails.module.css";
import { useNavigate } from "react-router-dom";
import MinusIcon from "../../../UI/Icons/MinusIcon";
import PlusIcon from "../../../UI/Icons/PlusIcon";
import {useSelector, useDispatch} from "react-redux";
import { setCart } from "../../../../redux/reducers/cartReducer.js";
import { toast } from "react-toastify";

const ProductDetails = ({ title, price, productId, onCart, quantity }) => {
  const [productAddingToCart, setProductAddingToCart] = useState(false);
  const [productRemovingFromCart, setProductRemovingCart] = useState(false);

  // const cart = useSelector((state)=> state.cart);
  const user = useSelector((state)=> state.auth.user);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const cart = useSelector((state)=> state.cart);

  const products = useSelector((state)=> state.products.products);


  const addProductToCart = async () => {
      // Function to add product to cart

      const newCart = {products: [...cart.products]};
      console.log(newCart);
      
           if(!user){

             navigate("/signin");
     
     
           }else{

            setProductAddingToCart(true);

            //get the cart
     
             
             const product = products.find(product=> product.id===productId);

             console.log(product);

             //check if cart exists

             

             if(newCart.products?.length>0){

              //check if product exists

              const productIndex = newCart.products.findIndex(product=> product.id===productId);
              if(productIndex>-1){
                newCart.products[productIndex].quantity++;
              }else{
                
                newCart.products.push({...product, quantity: 1});
              }

             }else{
              newCart.products.push({...product, quantity:1});
             }
     
     
           }

           await dispatch(setCart({newCart, uid: user?.uid}));
           setProductAddingToCart(false);
           toast.success("Product added to cart successfully");
     

  };
  const removeProduct = async () => {
    // Function to remaove the cart
    setProductRemovingCart(true);

    //remove cart from local redux

    //get the cart

    const newCart = {products: [...cart.products]};
     

    const productIndex = newCart.products.findIndex(product=> product.id===productId);
    newCart.products.splice(productIndex,1);

    //update the cart in firebase and redux
    dispatch(setCart({newCart, uid: user.uid}));

    setProductRemovingCart(false);
  };


  const handleAdd = async () => {
  // Function for Handling the product quantity increase
  const newCart = {products: [...cart.products]};

  const cartProductIndex = newCart.products.findIndex(product=> product.id===productId);
  const updatedProduct = {...newCart.products[cartProductIndex], quantity: newCart.products[cartProductIndex].quantity+1};

  newCart.products[cartProductIndex] = updatedProduct;

  //update the cart in firebase and redux
    dispatch(setCart({newCart, uid: user.uid}));

  
  
  };

  const handleRemove = async () => {
  // Handling the product quantity decrease

  const newCart = {products: [...cart.products]};

 const cartProductIndex = newCart.products.findIndex(product=> product.id===productId);

 const currentQuantity = newCart.products[cartProductIndex].quantity;

 if(currentQuantity-1<=0){
  newCart.products.splice(cartProductIndex,1);

 }else{

  const updatedProduct = {...newCart.products[cartProductIndex], quantity: currentQuantity-1};

  newCart.products[cartProductIndex] = updatedProduct;


 }
  

  //update the cart in firebase and redux
  dispatch(setCart({newCart, uid: user.uid}));

  };

  return (
    <div className={styles.productDetails}>
      <div className={styles.productName}>
        <p>{`${title.slice(0, 35)}...`}</p>
      </div>
      <div className={styles.productOptions}>
        <p>₹ {price}</p>
        {onCart && (
          <div className={styles.quantityContainer}>
            <MinusIcon handleRemove={handleRemove} />
            {quantity}
            <PlusIcon handleAdd={handleAdd} />
          </div>
        )}
      </div>
      {/* Conditionally Rendering buttons based on the screen */}
      {!onCart ? (
        <button
          className={styles.addBtn}
          title="Add to Cart"
          disabled={productAddingToCart}
          onClick={addProductToCart}
        >
          {productAddingToCart ? "Adding" : "Add To Cart"}
        </button>
      ) : (
        <button
          className={styles.removeBtn}
          title="Remove from Cart"
          onClick={removeProduct}
        >
          {productRemovingFromCart ? "Removing" : "Remove From Cart"}
        </button>
      )}
    </div>
  );
};

export default ProductDetails;
