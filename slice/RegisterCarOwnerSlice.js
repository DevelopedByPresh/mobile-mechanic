import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from "jwt-decode";


const BaseUrl = 'https://be-mobile-mech.fly.dev/api'










const initialState = {
 
    loading:false,
    message:null,
    error:null,

}






export const RegisterCarOwner = createAsyncThunk('registerCarOwner', async(data, {rejectWithValue}, ThunkAPI)=>{

      const token  = await  AsyncStorage.getItem('accessToken')
      const id = await AsyncStorage.getItem('userID')





    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/car-owner/${id}`,
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token 
        },
     
      
    }


    const response = await axios(config).then((response)=>{
        console.log(response.data, 'here')
     
         
        return  response.data.message
 
    }).catch((error)=>{
     

    
        if(error?.response?.data.status === 500){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
        }

        else if(error?.response?.data?.statusCode === 401){
            return rejectWithValue({ message: error?.response?.data?.message})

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



















const  RegisterCarOwnerSlice = createSlice({
    name:'registerCarOwner',
    initialState,

    reducers:{
        ClearError:(state, action) => {
            state.error = null
        },

        ClearMessage:(state, action) => {
            state.message = null
     
        }
    },


    extraReducers:(builders)=>{
      
            builders.addCase(RegisterCarOwner.pending, (state, action)=>{
                state.loading = true;
            })
    
            builders.addCase(RegisterCarOwner.fulfilled, (state, action)=>{
                state.loading = false;
             
                state.message = action.payload
              
            })
    
    
            builders.addCase(RegisterCarOwner.rejected, (state,action)=>{
                state.loading = false
                state.error = action.payload.message
               
              
             
            })







    
       



    },









  
})



export default RegisterCarOwnerSlice.reducer

export const { ClearError, ClearMessage} = RegisterCarOwnerSlice.actions




