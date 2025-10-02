import { createSelector } from "reselect";

const todosSelector = (state) => state.todos;

export const selectTodos = todosSelector;

export const selectTodoCount = createSelector(
  [todosSelector],
  (todos) => todos.length
);
