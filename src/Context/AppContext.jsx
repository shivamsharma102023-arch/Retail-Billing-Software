import React, { createContext, useEffect, useState } from "react";
import { fetchCategories } from "../Service/CategoryService";
import { fetchItems } from "../Service/ItemService";
import { AppConstants } from "../Util/Constant";

export const AppContext = createContext(null);

export const AppContextProvider = (props) => {
  const [categories, setCategories] = useState([]);
  const [items , setItems] = useState([]);
  const [itemCounts, setItemCounts] = useState({});
  const [auth , setAuth]= useState({jwt : null , role: null});
   const [searchTerm, setSearchTerm] = useState("");
   const [cartItems , setCartItems] = useState([]);


 const RAZORPAY_KEY_ID = AppConstants.RAZORPAY_KEY_ID;

   const addToCart =(item) =>{

const existingItem = cartItems.find(cartItem => cartItem.name === item.name);
if(existingItem){
setCartItems(cartItems.map(cartItem => cartItem.name === item.name ? {...cartItem , quantity: cartItem.quantity + 1 } : cartItem ));
} else {
  setCartItems([...cartItems , {...item , quantity : 1 }]); 
}

   }

   const removeFromCart = (itemId) =>{
    setCartItems(cartItems.filter(item=> item.itemId !== itemId));
   }

   
const updateQuantity = (itemId, newQuantity) => {
  if (newQuantity < 1) return;

  setCartItems(
    cartItems.map(item =>
      item.itemId === itemId
        ? { ...item, quantity: newQuantity }
        : item
    )
  );
};



  useEffect(() => {
    async function loadData() {
      if(localStorage.getItem("jwt") && localStorage.getItem("role")){
        setAuthData(
          localStorage.getItem("jwt"),
          localStorage.getItem("role")
        );
      }
        const categoriesResponse = await fetchCategories();
        setCategories(categoriesResponse.data);
       
        const itemsResponse = await fetchItems();
        setItems(itemsResponse.data);
        
    }loadData();
  },[]);




  const setAuthData = (jwt , role) =>{
    setAuth({jwt , role});
  }

  const clearCart = () =>{
    setCartItems([]);
  }


  const contextValue = {
    categories,
    setCategories,
    items,
    setItems,
      itemCounts,
    setItemCounts,
    auth , 
    setAuth,
    setAuthData,
  cartItems,
    addToCart,
    removeFromCart,
    updateQuantity, 
     clearCart,
      RAZORPAY_KEY_ID
  };

  return (
    <AppContext.Provider value={contextValue}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContext;