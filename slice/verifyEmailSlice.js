import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';


const BaseUrl = 'https://be-mobile-mech.fly.dev/api'



const initialState = {

    loading:false,
    message:null,
    error:null,
  
}








export const VerifyUserEmail = createAsyncThunk('verifyEmail', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/verify-email`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{
            
        AsyncStorage.setItem('accessToken', response.data.data.accessToken)

             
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





















const  VerifyEmailSlice = createSlice({
    name:'verify-email',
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
        }
    },


    extraReducers:(builders)=>{
   







        builders.addCase(VerifyUserEmail.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(VerifyUserEmail.fulfilled, (state, action)=>{
            state.loading = false;
            state.message = action.payload
          
        })


        builders.addCase(VerifyUserEmail.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })









    },









  
})



export default VerifyEmailSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = VerifyEmailSlice.actions




