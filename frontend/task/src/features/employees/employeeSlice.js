import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "./employeeAPI";

export const fetchEmployees = createAsyncThunk(
  "employees/fetch",
  async () => {
    return await api.GetData();
  }
);

export const createEmployee = createAsyncThunk(
  "employees/add",
  async (data) => {
    return await api.AddData(data);
  }
);

export const deleteEmployee = createAsyncThunk(
  "employees/delete",
  async (id) => {
    await api.DeleteData(id);
    return id;
  }
);
export const updateEmployee = createAsyncThunk(
  "employees/update",
  async (data) => {
    return await api.UpdateData(data);
  }
);

const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    list: [],
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter(
          (emp) => emp.id !== action.payload
        );
      })
  },
});

export default employeeSlice.reducer;