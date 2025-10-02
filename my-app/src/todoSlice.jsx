import { createSlice, nanoid } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: (text) => ({
        payload: {
          id: nanoid(),
          text,
        },
      }),
    },
    deleteTodo: (state, action) => state.filter((t) => t.id !== action.payload),
    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const item = state.find((t) => t.id === id);
      if (item) item.text = text;
    },
  },
});

export const { addTodo, deleteTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;
