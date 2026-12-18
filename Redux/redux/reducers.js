const initialState = {
    items: [],
    loading: false,
    error: null
};
export default function testReducer(state = initialState, action) {
    const { type, payload } = action;
    switch (type) {
        case 'FETCH_ITEMS_REQUEST':
            console.log("calling  FETCH_ITEMS_REQUEST .........");
            return {
                ...state, loading: true, error: null
            }
        case 'FETCH_ITEMS_SUCCESS':
            console.log("calling  FETCH_ITEMS_SUCCESS .........");
            return {
                ...state, loading: false, error: null, items: payload
            }
        case 'FETCH_ITEMS_FAILURE':
            console.log("calling  FETCH_ITEMS_FAILURE .........");
            return {
                ...state, loading: false, error: payload
            }
        case 'ADD_NEW_ITEM':
            console.log("calling  FETCH_ITEMS_FAILURE .........");
            return {
                ...state, items: payload
            }
        default:
            return state;
    }
} 