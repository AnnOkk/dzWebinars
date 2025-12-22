import {combineReducers} from "@reduxjs/toolkit";
import {catalogReducer} from "./catalogReducer.js";
import {cartReducer} from "./cartReducers.js";
import {orderReducer} from "./orderReducers.js";


export const rootReducer = combineReducers({
    catalog: catalogReducer,
    cart: cartReducer,
    order: orderReducer,
})