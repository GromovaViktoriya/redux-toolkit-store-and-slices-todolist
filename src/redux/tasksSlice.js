import {createSlice} from "@reduxjs/toolkit";

const initialValueTasks = {
    tasks: [],
    isLoading: false,
    error: null,
};

const tasksSlice = createSlice({
    name: 'tasks',
    initialState: initialValueTasks,
    reducers: {
        createTaskAC: (state, action) => {
            state.tasks.unshift(action.payload);
        },
        deleteTaskAC: (state, action) => {
            const taskToDeleteIndex = state.tasks.findIndex(task => task.id === action.payload);
            if (taskToDeleteIndex !== -1) {
                state.tasks.splice(taskToDeleteIndex, 1);
            }
        },
        updateTaskTitleAC: (state, action) => {
            let taskIndex = state.tasks.findIndex((task) => task.id === action.payload.id);
            if (taskIndex !== -1) {
                state.tasks[taskIndex].title = action.payload.title;
            }
        },
        toggleTaskStatusAC: (state, action) => {
            let taskIndex = state.tasks.findIndex((task) => task.id === action.payload);
            if (taskIndex !== -1) {
                state.tasks[taskIndex].completed = !state.tasks[taskIndex].completed;
            }
        },
        deleteFinishedTasksAC: (state, action) => {
            state.tasks = state.tasks.filter((task) => !action.payload.includes(task.id));
        },
        fetchStartAC: (state) => {
            state.error = null;
            state.isLoading = true;
        },
        fetchSuccessAC: (state, action) => {
            state.isLoading = false;
            state.tasks = action.payload;
        },
        setErrorAC: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        }
    }
})

export const {
    createTaskAC,
    deleteTaskAC,
    deleteFinishedTasksAC,
    fetchStartAC,
    fetchSuccessAC,
    setErrorAC,
    toggleTaskStatusAC,
    updateTaskTitleAC
} = tasksSlice.actions

export default tasksSlice.reducer