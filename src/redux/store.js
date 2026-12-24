import {combineReducers} from "redux";
import {loggerMiddleware} from "./loggerMiddleware.js";
import {configureStore} from "@reduxjs/toolkit";
import tasksSlice from "./tasksSlice.js";
import authSlice from "./authSlice.js";
import filterSlice from "./filterSlice.js";

const rootReducer = combineReducers({
    tasks: tasksSlice,
    auth: authSlice,
    filter: filterSlice,
})

const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(loggerMiddleware),
    devTools: process.env.NODE_ENV !== 'production', });

export default store;