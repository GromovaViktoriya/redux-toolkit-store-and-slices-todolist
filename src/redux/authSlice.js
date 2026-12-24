import {createSlice} from "@reduxjs/toolkit";

const hasToken = () => Boolean(localStorage.getItem('token'));

const initialValueAuth = {
    isAuth: false,
    isCheckingAuth: hasToken(),
    username: '',
    isLoading: false,
    error: null
}

const authSlice = createSlice({
    name: 'auth',
    initialState: initialValueAuth,
    reducers: {
        setIsAuthAC: (state, action) => {
            state.isAuth = action.payload;
        },
        setIsCheckingAuthAC: (state, action) => {
            state.isCheckingAuth = action.payload;
        },
        setUsernameAC: (state, action) => {
            state.username = action.payload;
        },
        setAuthErrorAC: (state, action) => {
            state.error = action.payload;
        },
        setAuthIsLoadingAC: (state, action) => {
            state.isLoading = action.payload;
        },
    }
})

export const {
    setIsAuthAC,
    setIsCheckingAuthAC,
    setUsernameAC,
    setAuthIsLoadingAC,
    setAuthErrorAC} = authSlice.actions;

export default authSlice.reducer;
