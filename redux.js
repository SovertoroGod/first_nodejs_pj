const { createStore } = require('redux');

function counterReducer(state = { count: 0 }, action) {
    switch (action.type) {
        case "INCREMENT":
            return { count: state.count += 1 };
        case "DECREMENT":
            return { count: state.count -= 1 };
        case "ADD":
            return { count: state.count + action.payload };
        default:
            return state
    }
}

const store = createStore(counterReducer);


store.subscribe(() => {
    console.log("Update State", store.getState());
});

store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "DECREMENT" });
store.dispatch({ type: "ADD", payload: 10 });
store.dispatch({ type: "DECREMENT" });