import { createSlice } from "@reduxjs/toolkit";

const historySlice = createSlice({
    name: 'history',
    initialState: { items: [] },
    reducers: {
        addConversion: (state, action) => {
            state.items.unshift(action.payload);
            if (state.items.length > 5) state.items = state.items.slice(0,5);
        },
        clearHistory: (state) => {
            state.items = [];
        }
    }
});

export const { addConversion, clearHistory } = historySlice.actions;
export default historySlice.reducer;
