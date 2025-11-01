import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchRates = createAsyncThunk(
    'currency/fetchRates',
    async()=>{
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/UAH');
        const data = await response.json();
        return data.rates;
    }
);

const currencySlice = createSlice({
    name: 'currency',
    initialState: {rates: {}, status: "idle", selectedCurrency: "USD", lastUpdated: null, error: null},
    reducers: {
        setCurrency: (state, action) => {
            state.selectedCurrency = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchRates.pending, (state) =>
        {
            state.status="loading";
            state.error = null;
        })
        .addCase(fetchRates.fulfilled, (state, action) =>
        {
            state.status="succeeded";
            if (action.payload && typeof action.payload === 'object') {
                state.rates=action.payload;
                state.lastUpdated = new Date().toISOString();
                state.error = null;
            } else {
                state.status="failed";
                state.error = 'Invalid rates data';
            }
        })
        .addCase(fetchRates.rejected, (state, action) =>{
            state.status="failed";
            state.error = action.error.message || 'Failed to fetch rates';
        });
    }
}

);
export const { setCurrency } = currencySlice.actions;
export default currencySlice.reducer;

// const counterSlice = createSlice({
//     name: 'counter',
//     initialState: { value: 0 },
//     reducers: {
//         increment: (state) => { state.value += 1; },
//         decrement: (state) => { state.value -= 1; },
//         incrementByAmount: (state, action) => { state.value += action.payload; },
//     },
// });
 // export const { increment, decrement, incrementByAmount } = counterSlice.actions;
 // export default counterSlice.reducer;