import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    list: [],
  },
  reducers: {
    setTasks: (state, action) => {
      state.list = action.payload;
    },
    addTask: (state, action) => {
      state.list.push(action.payload);
    },
    deleteTask: (state, action) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
    },
    updateTaskStatus: (state, action) => {
      const { taskId, status } = action.payload;
      const task = state.list.find((t) => t.id === taskId);
      if (task) {
        task.state = status;
      }
    },
    clearTasks: (state) => { // ⬅ added for logout
      state.list = [];
    },
  },
});

export const { setTasks, addTask, deleteTask, updateTaskStatus, clearTasks } =
  taskSlice.actions;
export default taskSlice.reducer;
