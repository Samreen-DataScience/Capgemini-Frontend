let initialState = {
    count : 0
}
function Reducer(state=initialState,action){
    switch(action.type){
        case "Increase":
            return {count: state.count+1}
        case "Decrease":
            return state.count>0? {count: state.count-1} : alert("Count is less than 0")
        case "Reset":
            return {count: 0}
        default:
            return state
    }
}

