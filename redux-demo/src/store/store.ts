// import { configureStore } from "@reduxjs/toolkit";
// import counterSlice from "./slice/counterSlice"
// import logger from 'redux-logger';

// export const store=configureStore({
//   reducer:{
//     Mycounter:counterSlice
    
//   },
//   middleware:(getcountercall)=>
//     getcountercall().concat(logger)
  

// })

// export type RootState=ReturnType<typeof store.getState>;
// export type AppDispatch=typeof store.dispatch;


import { configureStore, combineReducers } from "@reduxjs/toolkit";
import counterSlice from "./slice/counterSlice";
import logger from 'redux-logger';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // Defaults to LocalStorage

// 1. Combine Reducers (Best practice when using Persist)
const rootReducer = combineReducers({
  Mycounter: counterSlice,
});

// 2. Persist Config
const persistConfig = {
  key: 'root',
  storage,
  // whitelist: ['Mycounter'] // Optional: only save the counter
};

// 3. Create Persisted Reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // REQUIRED for Redux Persist to work without errors
    }).concat(logger),
});

// 4. Export Persistor
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;