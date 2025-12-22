import {ADD_BOOK, DELETE_BOOK, SET_CATALOG} from "../actions/catalogActions.js";

const initialState = {
    books: [],
}



export const catalogReducer = (state = initialState, action) => {
    switch (action.type) {
        case SET_CATALOG:
            return {...state, books: action.payload};
            case ADD_BOOK: {
                const newBooks = [...state.books,action.payload];
                localStorage.setItem('books', JSON.stringify(newBooks));
                return {...state, books: newBooks};
            }
                case DELETE_BOOK:{
                    const newBooks = state.books.filter(b => b.isbn !== action.payload);  //? b.book?
                    localStorage.setItem('books', JSON.stringify(newBooks));
                    return {...state, books: newBooks};

                }


        default: return state;
    }
}