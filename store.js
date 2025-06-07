import { configureStore } from "@reduxjs/toolkit";

import SignUpSlice from './slice/SignUpSlice';
import ForgotPasswordSlice from './slice/forgotPasswordSlice';
import ProfileSlice from './slice/ProfileSlice';
import InstantServiceSlice from "./slice/ServiceRequestSlice"
import ScheduleServiceSlice from "./slice/scheduleServiceSlice"





const store = configureStore({
    reducer:{
        signUp:SignUpSlice,
        forgotPassword: ForgotPasswordSlice,
        profile:ProfileSlice,
        instant : InstantServiceSlice,
        schedule:ScheduleServiceSlice
    }
})


export default store
