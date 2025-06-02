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


export const SignUpUser = createAsyncThunk('signUp', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/signup`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{
      
             
        return  response.data.message
 
    }).catch((error)=>{
       // console.log(error.response.status, 'here')
      
 
        if(error?.response?.data.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message[0] } )
 
        }

        else if(error?.response?.status === 409){
            return rejectWithValue({ message: error?.response?.data?.message})

        }
       
    })

    return response
})






export const VerifyUserEmail = createAsyncThunk('verifyEmail', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/verify-email`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{
            
               AsyncStorage.setItem('accessToken', response.data.accessToken)
             

        return  response.data.message
 
    }).catch((error)=>{
       
 
        if(error?.response?.data.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
        }
       
    })

    return response
})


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
 
        if(error?.response?.data.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
        }
       
    })

    return response
})







export const LoginUser = createAsyncThunk('LoginUser', async(data, {rejectWithValue}, ThunkAPI)=>{

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/auth/login`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{

        // console.log('token', response.data.data.accessToken)
        // console.log('token2', response.data.data.refreshToken)
              
               AsyncStorage.setItem('accessToken', response?.data?.data?.accessToken)
               AsyncStorage.setItem('refreshToken', response?.data?.data?.refreshToken)
             

        return  response.data.message
 
    }).catch((error)=>{
        console.log(error)
        
       
 
        if(error?.response?.data.statusCode === 401){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
        }
       
    })

    return response
})












const  SignUpSlice = createSlice({
    name:'sign-up',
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
        builders.addCase(SignUpUser.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(SignUpUser.fulfilled, (state, action)=>{
            state.loading = false;
         
            state.message = action.payload
          
        })


        builders.addCase(SignUpUser.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })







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








        builders.addCase(ResendOtp.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(ResendOtp.fulfilled, (state, action)=>{
            state.loading = false;
            state.OtpMessage = action.payload
          
        })


        builders.addCase(ResendOtp.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })





        builders.addCase(LoginUser.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(LoginUser.fulfilled, (state, action)=>{
            state.loading = false;
            state.message = action.payload
          
        })


        builders.addCase(LoginUser.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })


    },









  
})



export default SignUpSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = SignUpSlice.actions




