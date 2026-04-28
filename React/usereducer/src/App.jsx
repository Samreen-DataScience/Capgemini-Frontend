// import React, { useReducer } from 'react'

// function reducer(state,action){
//   switch(action.type){
//     case "Increase":
//       return state+1;
//     case "Decrease":
//       // return state-1;
//       return state>0? state-1 : alert("Count is less than 0")
//     case "Reset":
//       return 0;
//   }
// }

// const App = () => {
//   let initialState = 0;
//   let [state,dispatch] = useReducer(reducer,initialState);
//   return (
//     <div>
//       <h1>Count: {state}</h1>
//       <button onClick={()=>{dispatch({type:"Increase"})}}>Increment</button>
//       <button onClick={()=>{dispatch({type:"Decrease"})}}>Decrement</button>
//       <button onClick={()=>{dispatch({type:"Reset"})}}>Reset</button>
//     </div>
//   )
// }

// export default App





// import React from 'react'
// import {useDispatch, useSelector} from 'react-redux'
// const App = () => {
//   ////use dispatch : it is hook used to send the action objects
//   ////use Selector: it is hook used to read or get the data from the store..it accepts one call back funtion and call back functions accepts one parameter
//   ////that parameter is store.. automatically it comes from redux store
//   let dispatch = useDispatch()
//   let count = useSelector((state)=>{
//     return state.count
//   })
//   return (
//     <div>
//       <h1>Count: {count}</h1>
//       <button onClick={()=>dispatch({type: "INCREMENT"})}>Increment</button>
//       <button onClick={()=>dispatch({type: "DECREMENT"})}>Decrement</button>
//       <button onClick={()=>dispatch({type: "RESET"})}>Reset</button>
//     </div>
//   )
// }

// export default App




// =================================Redux===========================================


import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  fetchProductsAfterDelay,
} from "./Thunk/Reducer/Reducer.jsx";
import "./App.css";

const FALLBACK_IMAGE = (id) => `https://picsum.photos/seed/product-${id}/640/400`;

const isUsableImageUrl = (url) => {
  if (!url.startsWith("http")) return false;
  const blockedKeywords = ["placehold", "placeholder", "dummyimage", "via.placeholder"];
  return !blockedKeywords.some((keyword) => url.toLowerCase().includes(keyword));
};

const normalizeImageUrl = (value) => {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();

  // Some APIs return JSON-like strings inside array items.
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed) && typeof parsed[0] === "string") {
        return parsed[0].trim();
      }
    } catch {
      return "";
    }
  }

  return trimmed;
};

const getProductImage = (product) => {
  const imageFromArray = Array.isArray(product?.images)
    ? product.images
        .map((img) => normalizeImageUrl(img))
        .find((img) => isUsableImageUrl(img))
    : "";

  if (imageFromArray) return imageFromArray;
  const categoryImage = normalizeImageUrl(product?.category?.image);
  if (isUsableImageUrl(categoryImage)) {
    return categoryImage;
  }
  return FALLBACK_IMAGE(product?.id || "default");
};

const App = () => {

  // UseDispatch is a hook used to send the action object
  // UseSlector is a hook used to get the get the date or read the data from the store, it will accept one call back function, 
  // call back function will accept one parameter which is nothing but store automatically it comes from redux store
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.loading);
  const products = useSelector((state) => state.products);
  const error = useSelector((state) => state.error);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <p className="eyebrow">Redux Thunk Demo</p>
          <h1>Products List</h1>
          <p className="subtext">Fetch products using async middleware and side effects.</p>
        </header>

        <div className="actions">
          <button className="btn primary" onClick={() => dispatch(fetchProducts())}>
            Fetch Now
          </button>
          <button
            className="btn secondary"
            onClick={() => dispatch(fetchProductsAfterDelay(3000))}
          >
            Fetch After 3 Seconds
          </button>
        </div>

        {loading && <p className="status">Loading products...</p>}
        {error && <p className="status error">Error: {error}</p>}

        {!loading && !error && (
          <div className="grid">
            {(products || []).map((product) => (
              <article className="card" key={product.id}>
                <img
                  src={getProductImage(product)}
                  alt={product.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE(product.id);
                  }}
                />
                <div className="card-body">
                  <h3>{product.title}</h3>
                  <p className="category">{product.category?.name || "Category"}</p>
                  <p className="price">${product.price}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;

