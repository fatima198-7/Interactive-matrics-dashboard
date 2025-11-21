import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface FiltersState {
  timeRange: string;
  category: string;
  region: string;
}

export interface UIState {
  theme: string;
  filters: FiltersState;
}

export type FilterKey = keyof FiltersState;

const initialState: UIState = {
  theme: "light",
  filters: {
    timeRange: "7 Days",
    category: "All",
    region: "Global",
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<string>) => {
      state.theme = action.payload;
    },

    // Strongly typed version
    setFilter: (
      state,
      action: PayloadAction<{ key: FilterKey; value: string }>
    ) => {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
  },
});

export const { setTheme, setFilter } = uiSlice.actions;
export default uiSlice.reducer;
