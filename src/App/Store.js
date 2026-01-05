import { configureStore } from "@reduxjs/toolkit";
import todoReducer from '../Features/Todo/TodoSlice'

// export const Store = configureStore({
//     reducer : todoReducer
// })
export const store = configureStore({
  reducer: {
    todo: todoReducer
  }
})