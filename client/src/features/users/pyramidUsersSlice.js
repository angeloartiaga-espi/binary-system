import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../app/axios";

// Fetch all users specifically for the Organizational Pyramid
export const fetchPyramidUsers = createAsyncThunk(
  "pyramidUsers/fetchAll",
  async ({ search = "" } = {}, { rejectWithValue }) => {
    try {
      const res = await api.get("/users", {
        params: {
          page: 1,
          limit: 10000,
          search,
        },
      });

      return res.data.data.users || [];
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch pyramid users",
      );
    }
  },
);

const pyramidUsersSlice = createSlice({
  name: "pyramidUsers",

  initialState: {
    list: [],
    status: "idle",
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchPyramidUsers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchPyramidUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })

      .addCase(fetchPyramidUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload ||
          action.error?.message ||
          "Failed to fetch pyramid users";
      });
  },
});

export default pyramidUsersSlice.reducer;
