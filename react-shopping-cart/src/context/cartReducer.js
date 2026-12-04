export const CART_ACTIONS = {
  ADD: 'add',
  DECREASE: 'decrease',
  REMOVE: 'remove',
  CLEAR: 'clear'
};

export function cartReducer(state, action) {
  switch (action.type) {
    case CART_ACTIONS.ADD: {
      const product = action.payload;
      const existing = state.find((item) => item.id === product.id);
      if (existing) {
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...product, quantity: 1 }];
    }

    case CART_ACTIONS.DECREASE: {
      const productId = action.payload;
      return state
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    }

    case CART_ACTIONS.REMOVE: {
      const productId = action.payload;
      return state.filter((item) => item.id !== productId);
    }

    case CART_ACTIONS.CLEAR: {
      return [];
    }

    default:
      return state;
  }
}
