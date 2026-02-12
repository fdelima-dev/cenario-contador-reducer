import { configureStore } from "@reduxjs/toolkit";
import contadorReducer from './contadorReducer';

const store = configureStore({
    reducer: contadorReducer
});

export default store;