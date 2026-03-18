// src/context/CartContext.jsx 
import { createContext, useContext, useReducer } from 'react'; 
 
// Initial state 
const initialState = { 
  items: [], 
  totalItems: 0, 
  totalPrice: 0, 
}; 
 
// Reducer function
function cartReducer(state, action) { 
  switch (action.type) { 

    case 'ADD_ITEM': { 
      const existingIndex = state.items.findIndex( 
        (item) => item.id === action.payload.id 
      ); 
 
      let newItems; 
      if (existingIndex >= 0) { 
        newItems = state.items.map((item, index) => 
          index === existingIndex 
            ? { ...item, quantity: item.quantity + 1 } 
            : item 
        ); 
      } else { 
        newItems = [...state.items, { ...action.payload, quantity: 1 }]; 
      } 
 
      return calculateTotals(newItems); 
    } 

    case 'REMOVE_ITEM': { 
      const newItems = state.items.filter( 
        (item) => item.id !== action.payload 
      ); 
      return calculateTotals(newItems); 
    } 

    // TAMBAHAN: INCREASE
    case 'INCREASE_QTY': {
      const newItems = state.items.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      return calculateTotals(newItems);
    }

    // TAMBAHAN: DECREASE
    case 'DECREASE_QTY': {
      const newItems = state.items
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0); // hapus kalau 0

      return calculateTotals(newItems);
    }

    case 'CLEAR_CART': 
      return initialState;

    default: 
      return state; 
  } 
} 

// helper biar ga ngulang reduce terus
function calculateTotals(items) {
  return {
    items,
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    ),
  };
}
 
// Create context 
const CartContext = createContext(); 
 
// Provider component 
export function CartProvider({ children }) { 
  const [state, dispatch] = useReducer(cartReducer, initialState); 
 
  const addItem = (product) => { 
    dispatch({ type: 'ADD_ITEM', payload: product }); 
  }; 
 
  const removeItem = (productId) => { 
    dispatch({ type: 'REMOVE_ITEM', payload: productId }); 
  }; 
 
  const clearCart = () => { 
    dispatch({ type: 'CLEAR_CART' }); 
  }; 

  // TAMBAHAN
  const increaseQty = (id) => {
    dispatch({ type: 'INCREASE_QTY', payload: id });
  };

  const decreaseQty = (id) => {
    dispatch({ type: 'DECREASE_QTY', payload: id });
  };
 
  return ( 
    <CartContext.Provider 
      value={{ 
        ...state, 
        addItem, 
        removeItem, 
        clearCart,
        increaseQty,
        decreaseQty
      }}
    > 
      {children} 
    </CartContext.Provider> 
  ); 
} 
 
// Custom hook 
export function useCart() { 
  const context = useContext(CartContext); 
  if (!context) { 
    throw new Error('useCart must be used within a CartProvider'); 
  } 
  return context; 
}