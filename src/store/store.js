import {configureStore} from '@reduxjs/toolkit';
import currencyReducer from '../features/currencySlice';
import historyReducer from '../features/historySlice';

export const store = configureStore({
    reducer:{
        currency: currencyReducer,
        history: historyReducer,
    }
});
