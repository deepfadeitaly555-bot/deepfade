import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"; 
import axios from "axios";
import { siteUrl } from "../../App";

export const fetchCoupe = createAsyncThunk(
  'coupe/fetchCoupe',
  async () => {
    const res = await axios.get(`${siteUrl}/rondez-vous/coupe`)
    const data = await res.data
    return data
  }
)


const initialState = {
  isLoading: true,
  data: [],
  hasError: false
}

const coupeSlice = createSlice({
  name: 'coupe',
  initialState,
  reducers: {},
  extraReducers: {
    [fetchCoupe.pending]: (state) => {
      state.isLoading = true
      state.hasError = false
    },
    [fetchCoupe.fulfilled]: (state,{payload}) => {
      state.isLoading = false
      state.hasError = false
      state.data = payload
    },
    [fetchCoupe.rejected]: (state) => {
      state.isLoading = false
      state.hasError = true
    }
  }
})

export default coupeSlice.reducer

