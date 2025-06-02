import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';


const BaseUrl = 'https://be-mobile-mech.fly.dev/api'



const initialState = {
    email:null,

   token:null,
   // user:{},
    loading:false,
    message:null,
    error:null,
    OtpMessage:null,
    OtpError:null
}


export const SendEmail = createAsyncThunk('forgot-password', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/forgot-password`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{
          
        return  response.data.message
 
    }).catch((error)=>{
  
 
        if(error?.response?.data.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
        }
       
    })

    return response
})




export const ResetPassword = createAsyncThunk('resetPassword', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/reset-password`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{
         
        return  response.data.message
 
    }).catch((error)=>{
        if(error?.response?.data.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
        }
       
    })

    return response
})










const  ForgotPasswordSlice = createSlice({
    name:'forgot-password',
    initialState,

    reducers:{
        Stoploading:(state, action) => {
            state.loading = false;
        },

        ClearError:(state, action) => {
            state.error = null
        },

        ClearMessage:(state, action) => {
            state.message = null
            state.OtpMessage = null
        }
    },


    extraReducers:(builders)=>{
        builders.addCase(SendEmail.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(SendEmail.fulfilled, (state, action)=>{
            state.loading = false;
         
            state.message = action.payload
          
        })


        builders.addCase(SendEmail.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })









    
            builders.addCase(ResetPassword.pending, (state, action)=>{
                state.loading = true;
            })
    
            builders.addCase(ResetPassword.fulfilled, (state, action)=>{
                state.loading = false;
             
                state.message = action.payload
              
            })
    
    
            builders.addCase(ResetPassword.rejected, (state,action)=>{
                state.loading = false
                state.error = action.payload.message
               
              
             
            })




    },









  
})



export default ForgotPasswordSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = ForgotPasswordSlice.actions




