import { configureStore } from "@reduxjs/toolkit";

import SignUpSlice from './slice/SignUpSlice';
import ForgotPasswordSlice from './slice/forgotPasswordSlice';
import ProfileSlice from './slice/ProfileSlice';
import InstantServiceSlice from "./slice/InstantServiceSlice"
import ScheduleServiceSlice from "./slice/scheduleServiceSlice"
import LoginSlice from "./slice/loginSlice"
import VerifyEmailSlice from "./slice/verifyEmailSlice"
import SendEmailSlice from "./slice/sendEmailSlice"
import ResendOTPSlice from "./slice/resendOTPSlice"
import RegisterMechanicSlice from "./slice/RegisterMechanicSlice"
import RegisterCarOwnerSlice from "./slice/RegisterCarOwnerSlice"
import  GoogleSignInSlice  from "./slice/GoogleSignInSlice";
import ChatSlice from "./slice/ChatSlice"




const store = configureStore({
    reducer:{
        chat:ChatSlice,
        GoogleAuth :GoogleSignInSlice,
        registerCarOwner:RegisterCarOwnerSlice,
        registerMechanic:RegisterMechanicSlice,
        resendOTP:ResendOTPSlice,
        sendEmail:SendEmailSlice,
        verify:VerifyEmailSlice,
        login:LoginSlice,
        signUp:SignUpSlice,
        forgotPassword: ForgotPasswordSlice,
        profile:ProfileSlice,
        instant : InstantServiceSlice,
        schedule:ScheduleServiceSlice
    }
})


export default store
