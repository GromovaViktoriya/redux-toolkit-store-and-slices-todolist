import {createSlice} from "@reduxjs/toolkit";

const initialValueFilters = {
    filter: 'all',
}

const filterSlice = createSlice({
    name: 'filter',
    initialState: initialValueFilters,
    reducers: {
        setFilterAC: (state, action) => {
            state.filter = action.payload;
        }
    }
})

export const {setFilterAC} = filterSlice.actions;
export default filterSlice.reducer;