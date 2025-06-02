import { configureStore } from "@reduxjs/toolkit";

import SignUpSlice from './slice/SignUpSlice';
import ForgotPasswordSlice from './slice/forgotPasswordSlice';
import ProfileSlice from './slice/ProfileSlice';



const store = configureStore({
    reducer:{
        signUp:SignUpSlice,
        forgotPassword: ForgotPasswordSlice,
        profile:ProfileSlice
    }
})


export default store
