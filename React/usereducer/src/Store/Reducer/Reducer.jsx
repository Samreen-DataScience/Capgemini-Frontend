// Initial state
const initialState = {
  count: 0,
};

// Reducer function: takes current state and action, returns new state
const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "DECREMENT":
      return state.count > 0 ? { ...state, count: state.count - 1 } : (alert("Count is less than 0"), state);
    case "RESET":
      return { ...state, count: 0 };
    default:
      return state;
  }
};

export default Reducer;
