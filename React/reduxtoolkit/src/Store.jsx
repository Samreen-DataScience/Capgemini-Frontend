import { configureStore } from "@reduxjs/toolkit"
import counterReducer from "../src/Slice"
export let store = configureStore({
    reducer : {
        counter : counterReducer
    }
})