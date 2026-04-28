const initialState = {
	loading: false,
	products: [],
	error: "",
};

const reducer = (state = initialState, action) => {
	switch (action.type) {
		case "FETCH_PRODUCTS_REQUEST":
			return { ...state, loading: true, error: "" };
		case "FETCH_PRODUCTS_SUCCESS":
			return { ...state, loading: false, products: action.payload, error: "" };
		case "FETCH_PRODUCTS_FAILURE":
			return { ...state, loading: false, products: [], error: action.payload };
		default:
			return state;
	}
};

export const fetchProducts = () => {
	return async (dispatch) => {
		dispatch({ type: "FETCH_PRODUCTS_REQUEST" });
		try {
			const response = await fetch("https://api.escuelajs.co/api/v1/products/");
			if (!response.ok) {
				throw new Error("Failed to fetch products");
			}
			const data = await response.json();
			dispatch({ type: "FETCH_PRODUCTS_SUCCESS", payload: data });
		} catch (error) {
			dispatch({
				type: "FETCH_PRODUCTS_FAILURE",
				payload: error.message || "Something went wrong",
			});
		}
	};
};

// Example timer side-effect thunk
export const fetchProductsAfterDelay = (delayMs = 2000) => {
	return (dispatch) => {
		setTimeout(() => {
			dispatch(fetchProducts());
		}, delayMs);
	};
};

export default reducer;
