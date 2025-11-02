import React, { useEffect, useState } from "react";
import styles from "./HomePage.module.css";
import ProductList from "../../components/Product/ProductList/ProductList";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import { initializeProducts, productActions, productSelector } from "../../redux/reducers/productsReducer.js";
import { useDispatch,useSelector } from "react-redux";
import Loader from "../../components/UI/Loader/Loader.js";
import { db } from "../../config/firebase.js";
import {collection, doc, getDoc, setDoc} from "firebase/firestore";
import { userSelector } from "../../redux/reducers/authReducer.js";
import { useNavigate } from "react-router-dom";



function HomePage() {
  const [query, setQuery] = useState("");
  const [priceRange, setPriceRange] = useState(75000);
  const [categories, setCategories] = useState({
    mensFashion: false,
    electronics: false,
    jewelery: false,
    womensClothing: false,
  });

  const dispatch = useDispatch();
  const filteredProducts = useSelector(productSelector);
  const {filter, queryProducts} = productActions;

  // Fetch products on app mount
  useEffect(()=>{
    dispatch(initializeProducts(priceRange));


  }, [priceRange]);


  // Rerender the products if the search or filter parameters change

  //based on filter params change

  useEffect(()=>{
    const filters = [];
    if(categories.mensFashion){
      filters.push("men's clothing");
    }
    if(categories.electronics){
      filters.push("electronics");
    }
    if(categories.jewelery){
      filters.push("jewelery");
    }
    if(categories.womensClothing){
      filters.push("women's clothing");
    }

    dispatch(filter(filters));


  }, [categories]);

  //based on search query

  useEffect(()=>{
    if(query==""){
      dispatch(queryProducts([]));

    }else{
      const productTitles = [];
    filteredProducts.forEach(product => {
      if(product.title.toLowerCase().includes(query)){
        productTitles.push(product.title);
      }
      
    });

    dispatch(queryProducts(productTitles));
      
    }
    

    
  }, [query]);





  // Display loader while products are fetching using the Loader Component


  return (
    <div className={styles.homePageContainer}>
      {(filteredProducts.length==0)?(<Loader />): null}
      <FilterSidebar
        setPriceRange={setPriceRange}
        setCategories={setCategories}
        priceRange={priceRange}
      />
      <form className={styles.form}>
        <input
          type="search"
          placeholder="Search By Name"
          className={styles.searchInput}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>
      
      {filteredProducts.length ? (
        <ProductList products={filteredProducts} onCart={false}/>
      ) : null}
    </div>
  );
}

export default HomePage;
