import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface KPI {
  revenue: number;
  users: number;
  bounce: number;
  conversion: number;
}

interface MetricsState {
  kpi: KPI;
  loading: boolean;
}

const initialState: MetricsState = {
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
    fetchMetricsSuccess: (state, action: PayloadAction<KPI>) => {
      state.kpi = action.payload;
      state.loading = false;
    },
  },
});

export const { fetchMetricsStart, fetchMetricsSuccess } = metricsSlice.actions;
export default metricsSlice.reducer;
