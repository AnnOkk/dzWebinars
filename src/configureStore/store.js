import {applyMiddleware, createStore} from "@reduxjs/toolkit";
import {rootReducer} from "../reducers/combineReducer.js";

export const store = createStore(
    rootReducer,
    applyMiddleware()
)