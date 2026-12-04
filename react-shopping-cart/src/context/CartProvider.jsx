import { useEffect, useMemo, useReducer } from 'react';
import { CartContext } from './CartContext';
import { CART_ACTIONS, cartReducer } from './cartReducer';

const CART_STORAGE_KEY = 'react-shopping-cart-items';

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [items]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      subtotal,
      addItem: (product) => dispatch({ type: CART_ACTIONS.ADD, payload: product }),
      decreaseItem: (id) => dispatch({ type: CART_ACTIONS.DECREASE, payload: id }),
      removeItem: (id) => dispatch({ type: CART_ACTIONS.REMOVE, payload: id }),
      clearCart: () => dispatch({ type: CART_ACTIONS.CLEAR })
    }),
    [items, totalCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
