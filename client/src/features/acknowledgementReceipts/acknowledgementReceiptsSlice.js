import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../app/axios";

export const fetchAcknowledgementReceipts = createAsyncThunk(
  "acknowledgementReceipts/fetchAll",
  async (
    { page = 1, limit = 10, search = "", transactionType = "" } = {},
    { rejectWithValue },
  ) => {
    try {
      const res = await api.get("/acknowledgement-receipts", {
        params: { page, limit, search, transactionType },
      });

      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch receipts",
      );
    }
  },
);

export const fetchAcknowledgementReceiptById = createAsyncThunk(
  "acknowledgementReceipts/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/acknowledgement-receipts/${id}`);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch receipt",
      );
    }
  },
);

export const createAcknowledgementReceipt = createAsyncThunk(
  "acknowledgementReceipts/create",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post("/acknowledgement-receipts", payload);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to create receipt",
      );
    }
  },
);

export const updateAcknowledgementReceipt = createAsyncThunk(
  "acknowledgementReceipts/update",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/acknowledgement-receipts/${id}`, payload);

      return res.data.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update receipt",
      );
    }
  },
);

export const deleteAcknowledgementReceipt = createAsyncThunk(
  "acknowledgementReceipts/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/acknowledgement-receipts/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to delete receipt",
      );
    }
  },
);

const acknowledgementReceiptsSlice = createSlice({
  name: "acknowledgementReceipts",

  initialState: {
    list: [],
    selectedReceipt: null,
    total: 0,
    page: 1,
    totalPages: 1,
    status: "idle",
    error: null,
  },

  reducers: {
    clearSelectedReceipt: (state) => {
      state.selectedReceipt = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // LIST
      .addCase(fetchAcknowledgementReceipts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchAcknowledgementReceipts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload.items;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchAcknowledgementReceipts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // SINGLE RECEIPT
      .addCase(fetchAcknowledgementReceiptById.fulfilled, (state, action) => {
        state.selectedReceipt = action.payload;
      })

      // CREATE
      .addCase(createAcknowledgementReceipt.fulfilled, (state, action) => {
        state.selectedReceipt = action.payload;
      })

      // UPDATE
      .addCase(updateAcknowledgementReceipt.fulfilled, (state, action) => {
        state.selectedReceipt = action.payload;

        state.list = state.list.map((receipt) =>
          receipt.id === action.payload.id ? action.payload : receipt,
        );
      })

      // DELETE
      .addCase(deleteAcknowledgementReceipt.fulfilled, (state, action) => {
        state.list = state.list.filter(
          (receipt) => receipt.id !== action.payload,
        );

        if (state.selectedReceipt?.id === action.payload) {
          state.selectedReceipt = null;
        }
      });
  },
});

export const { clearSelectedReceipt } = acknowledgementReceiptsSlice.actions;

export default acknowledgementReceiptsSlice.reducer;
