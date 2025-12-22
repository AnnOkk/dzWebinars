export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const CHANGE_QTY = 'CHANGE_QTY';
export const CLEAR_CART = 'CLEAR_CART';

export const addToCart = (book) => ({
    type: ADD_TO_CART,
    payload: book,
})

export const removeFromCart = (book) => ({
    type: REMOVE_FROM_CART,
    payload: book, //?isbn
})

export const changeQty = (book) => ({
    type: CHANGE_QTY,
    payload: book, //?
})

export const clearCart = (book) => ({
    type: CLEAR_CART,
    payload: book, //?
})