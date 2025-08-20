import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';


const BaseUrl = 'https://be-mobile-mech.fly.dev/api'



const initialState = {

    loading:false,
    message:null,
    error:null,
    mechanics:[]
 
}












export const RegisterScheduleService = createAsyncThunk('registerScheduleService', async(data, {rejectWithValue}, ThunkAPI)=>{

      const token  = await  AsyncStorage.getItem('accessToken')
      const id = await AsyncStorage.getItem('userID')





    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/request/schedule`,
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token 
        },
     
      
    }


    const response = await axios(config).then((response)=>{
        console.log(response.data, 'schedule success')
     
         
        return  response.data
 
    }).catch((error)=>{
     

    
        if(error?.response?.data.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message[0] } )
 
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
























const  ScheduleServiceSlice = createSlice({
    name:'instant-service',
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
     

           builders.addCase(RegisterScheduleService.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(RegisterScheduleService.fulfilled, (state, action)=>{
            state.loading = false;
         
            state.message = action.payload.message

            state.mechanics = action.payload.data.mechanics
          
        })


        builders.addCase(RegisterScheduleService.rejected, (state,action)=>{
            state.loading = false
            state.error =action.payload.message
           
          
         
        })






    },









  
})



export default ScheduleServiceSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = ScheduleServiceSlice.actions




