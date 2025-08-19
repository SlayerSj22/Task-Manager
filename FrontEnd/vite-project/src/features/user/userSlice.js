import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  id: null,
  email: null,
  isAuthenticated: false,
  loading: true,  // ✅ initially loading
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.id = action.payload.id;
      state.email = action.payload.email;
      state.isAuthenticated = true;
      state.loading = false;
    },
    clearUser: (state) => {
      state.id = null;
      state.email = null;
      state.isAuthenticated = false;
      state.loading = false;
    },
    startLoading: (state) => {
      state.loading = true;
    },
  },
});


export const { setUser, clearUser,startLoading } = userSlice.actions;
export default userSlice.reducer;
