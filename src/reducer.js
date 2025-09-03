import { ADD_TO_CARD,REMOVE_FROM_CARD } from "./constant"

const initialState = {
    items: [],
    totalCount: 0,
    totalAmount: 0
};

export const reducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CARD:
            const existingItem = state.items.find(item => item.id === action.data.id);
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.data.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                    totalCount: state.totalCount + 1,
                    totalAmount: state.totalAmount + action.data.proce
                };
            } else {
                return {
                    ...state,
                    items: [...state.items, { ...action.data, quantity: 1 }],
                    totalCount: state.totalCount + 1,
                    totalAmount: state.totalAmount + action.data.proce
                };
            }
        case REMOVE_FROM_CARD:
            const itemToRemove = state.items.find(item => item.id === action.data);
            if (itemToRemove) {
                const newItems = itemToRemove.quantity === 1 
                    ? state.items.filter(item => item.id !== action.data)
                    : state.items.map(item =>
                        item.id === action.data
                            ? { ...item, quantity: item.quantity - 1 }
                            : item
                    );
                return {
                    ...state,
                    items: newItems,
                    totalCount: state.totalCount - 1,
                    totalAmount: state.totalAmount - itemToRemove.proce
                };
            }
            return state;
        default:
            return state;
    }
}

