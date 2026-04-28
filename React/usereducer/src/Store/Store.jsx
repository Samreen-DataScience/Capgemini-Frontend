import { createStore } from "redux";
import Reducer from "./Reducer/Reducer.jsx";
let store = createStore(Reducer);
// y we are passing reducer here?
// store needs reducer to know hoe to update the state when dispatch sends an action
// Reducer it gives the latest store (store means state)
export default store;
