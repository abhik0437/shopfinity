import React from "react";
import styles from "./ProductImage.module.css";

// Product Image Component
const ProductImage = ({ image }) => {
  return (
    <div className={styles.imageContainer}>
      <img
        src={image}
        alt="Product"
        width="100%"
        height="100%"
        style={{ objectFit: "contain", aspectRatio: 1 }}
        onError={(e)=> {
          e.target.src="https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=600"
        }}
      />
    </div>
  );
};

export default ProductImage;
