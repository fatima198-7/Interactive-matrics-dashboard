import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  kpi: { revenue: 0, users: 0, bounce: 0, conversion: 0 },
  loading: false,
};

const metricsSlice = createSlice({
  name: "metrics",
  initialState,
  reducers: {
    fetchMetricsStart: (state) => {
      state.loading = true;
    },
    fetchMetricsSuccess: (state, action) => {
      state.kpi = action.payload;
      state.loading = false;
    },
  },
});

export const { fetchMetricsStart, fetchMetricsSuccess } = metricsSlice.actions;
export default metricsSlice.reducer;
