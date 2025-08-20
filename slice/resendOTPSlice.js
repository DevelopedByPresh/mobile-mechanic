import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';


const BaseUrl = 'https://be-mobile-mech.fly.dev/api'



const initialState = {

    OtpLoading:false,
   OtpMessage:null,
    OtpError:null,

}










export const ResendOtp = createAsyncThunk('resendOtp', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/resend-otp`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{
  
              
             return  response.data.message
 
    }).catch((error)=>{
 
        if(error?.response?.data?.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
        }
             else if(error?.response?.data?.statusCode === 502){
            return rejectWithValue({ message: 'Network error, Please try again later!'})

        }
         else if(error?.response?.status === 503){
            return rejectWithValue({ message: 'Network error, Please try again later!'})

        }
       
    })

    return response
})



















const  ResendOTPSlice = createSlice({
    name:'resend-otp',
    initialState,

    reducers:{
        Stoploading:(state, action) => {
            state.OtpLoading = false;
        },

        ClearResendError:(state, action) => {
            state.OtpError = null
        },

        ClearResendMessage:(state, action) => {
            state.OtpMessage = null
        }
    },


    extraReducers:(builders)=>{
  

        builders.addCase(ResendOtp.pending, (state, action)=>{
            state.OtpLoading = true;
        })

        builders.addCase(ResendOtp.fulfilled, (state, action)=>{
            state.OtpLoading = false;
            state.OtpMessage = action.payload
          
        })


        builders.addCase(ResendOtp.rejected, (state,action)=>{
            state.OtpLoading = false
            state.OtpError = action.payload.message
           
          
         
        })






    },









  
})



export default ResendOTPSlice.reducer

export const { ClearResendError, ClearResendMessage} = ResendOTPSlice.actions




