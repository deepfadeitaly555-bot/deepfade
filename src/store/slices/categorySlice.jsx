import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'
import { siteUrl } from "../../App";

export const fetchCategory = createAsyncThunk(
  'category/fetchCategory',
  async () => {
    const res = await axios.get(`${siteUrl}/rondez-vous/category`)
    const data = await res.data
    return data
  }
)
const initialState = {
  data: [],
  isLoading: true,
  hasError: false
}


const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {},
  extraReducers: {
    [fetchCategory.pending]: (state) => {
      state.isLoading = true
      state.hasError = false
    },
    [fetchCategory.fulfilled]: (state,{payload}) => {
      state.isLoading = false
      state.data = payload
      state.hasError = false
    },
    [fetchCategory.rejected]: (state) => {
      state.isLoading = false
      state.hasError = true
    }
  }
})

export default categorySlice.reducer