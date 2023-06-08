import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, { payload }) => {
      const mydata = state.data.filter(obj => obj.id !== payload.id)
      state.data = [...mydata,payload]
    },
    deleteItem: (state, {payload}) => {
      // const index = state.data.findIndex(obj => obj.id === payload)

      // if (index > -1) {
      //   state.data = state.data.splice(index,1)
      // }
      state.data = state.data.filter(obj => obj.id !== payload)
    }
  },
});

export const { addToCart, deleteItem } = cartSlice.actions;

export default cartSlice.reducer;
