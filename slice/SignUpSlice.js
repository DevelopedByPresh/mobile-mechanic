import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';


const BaseUrl = 'https://be-mobile-mech.fly.dev/api'



const initialState = {
 
    loading:false,
    message:null,
    error:null,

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
    
      
 
        if(error?.response?.data?.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message[0] } )
 
        }

        else if(error?.response?.status === 409){
            return rejectWithValue({ message: error?.response?.data?.message})

        }
          else if(error?.response?.status === 502){
            return rejectWithValue({ message: 'Network error, Please try again later!'})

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










    },









  
})



export default SignUpSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = SignUpSlice.actions




