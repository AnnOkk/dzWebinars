export const SET_CATALOG = 'SET_CATALOG';
export const ADD_BOOK = 'ADD_BOOK';
export const DELETE_BOOK = 'DELETE_BOOK';

export const setCatalog = (books) => ({
    type: SET_CATALOG,
    payload:books
})

export const addBook = book => ({
    type: ADD_BOOK,
    payload: book
})
export const deleteBook = book => ({
    type: DELETE_BOOK,
    payload: book //isbn?
})

