import { createContext, useState } from "react";

export const MyStore = createContext();

export const ContextProvider = ({ children }) => {
   const [isCartOpen, setIsCartOpen] = useState(false)

   const [cartItems, setCartItems] = useState([])
  

   const deleteItem = (id)=>{
    let leftCartItems = cartItems.filter((val)=>{
      return val.id  !== id;
    })
    setCartItems(leftCartItems)
  }

  const incrementQuantity = (id) => {
    setCartItems((prev)=>{
     return prev.map((val)=>{
        return val.id === id ? {...val, quantity:val.quantity+1} : val
      })
    })
  }

  const decrementQuantity = (id) => {
    setCartItems((prev)=>{
     return prev.map((val)=>{
        return val.id === id  ? {...val, quantity:val.quantity-1} : val
      }).filter((val)=> val.quantity > 0)
    })
  }

   return <MyStore.Provider value={{incrementQuantity,decrementQuantity , isCartOpen, setIsCartOpen, cartItems, setCartItems, deleteItem}}>{children}</MyStore.Provider>
}