import { combineReducers, configureStore } from '@reduxjs/toolkit';
import cartReducer from "./cartSlice"; 
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage' // defaults to localStorage for web

const persistConfig = {
  key: "root",   // key for storage
  storage,       // storage engine (localStorage in web)
};
const rootReducer = combineReducers({
  cartReducer: cartReducer,
})

//Make your cart reducer persistent:
const persistedCartReducer = persistReducer(persistConfig, rootReducer);


// Creates a store (that "global backpack").
// It holds all your app state in one place.
export const store = configureStore({
  //reducer: { cartReducer},//tell Redux about the cart slice
  reducer: { persistedCartReducer },
  middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware({
    serializableCheck: {
      // Ignore redux-persist actions that contain non-serializable values
      ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
    },
  }),
});
// Takes reducers (functions that say how the state changes).
// Example: cartReducer will say what happens when you "add to cart".

// Types for later use in components
export type RootState = ReturnType<typeof store.getState>;//helps us know the shape of our global state (TypeScript typing).
export type AppDispatch = typeof store.dispatch;//helps us know what actions we can send to Redux.
export const persistor = persistStore(store);

