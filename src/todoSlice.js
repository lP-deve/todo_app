import { createSlice } from "@reduxjs/toolkit";

const initialState = [
    { id: 1, text: "Dinner", time: "Today at 8:00 PM", completed: true },
    { id: 2, text: "Walk with Coby", time: "Today at 3:30 PM", completed: false },
    { id: 3, text: "Buy Groceries", time: "Today at 10:00 AM", completed: false },
    { id: 4, text: "Go to repair shop", time: "Today at 9:00 AM", completed: false },
];

const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            state.push({
                id: Date.now(),
                text: action.payload.text,
                time: action.payload.time,
                completed: false,
            });
        },

        toggleTodo: (state, action) => {
            const todo = state.find((t) => t.id === action.payload);
            if (todo) todo.completed = !todo.completed;
        },
        deleteTodo: (state, action) => {
            return state.filter((t) => t.id !== action.payload);
        },
    },
});

export const { addTodo, toggleTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
