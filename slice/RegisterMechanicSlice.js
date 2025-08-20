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












export const RegisterMechanic = createAsyncThunk('registerMechanic', async(data, {rejectWithValue}, ThunkAPI)=>{

    const token  = await  AsyncStorage.getItem('accessToken')
    const id = await AsyncStorage.getItem('userID')





  const config = {
      method:'post',
      data:data,
      url:`${BaseUrl}/mechanic/${id}`,
      headers: { 
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token 
      },
   
    
  }


  const response = await axios(config).then((response)=>{
      console.log(response.data, 'here')
   
       
      return  response.data.message

  }).catch((error)=>{
   

      if(error?.response?.data.statusCode === 400){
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











const  RegisterMechanicSlice = createSlice({
    name:'registerMechanic',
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
  
            builders.addCase(RegisterMechanic.pending, (state, action)=>{
                state.loading = true;
            })
    
            builders.addCase(RegisterMechanic.fulfilled, (state, action)=>{
                state.loading = false;
             
                state.message = action.payload
              
            })
    
    
            builders.addCase(RegisterMechanic.rejected, (state,action)=>{
                state.loading = false
                state.error = action.payload.message
               
              
             
            })




    },









  
})



export default RegisterMechanicSlice.reducer

export const { error, ClearMessage, ClearError} = RegisterMechanicSlice.actions




