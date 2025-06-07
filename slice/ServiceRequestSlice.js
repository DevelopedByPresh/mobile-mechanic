import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';


const BaseUrl = 'https://be-mobile-mech.fly.dev/api'



const initialState = {

    vehicles:[],
    loading:false,
    message:null,
    error:null,
 
}












export const RegisterInstantService = createAsyncThunk('registerInstantService', async(data, {rejectWithValue}, ThunkAPI)=>{

      const token  = await  AsyncStorage.getItem('accessToken')
      const id = await AsyncStorage.getItem('userID')





    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/car-owner/service-request/instant`,
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token 
        },
     
      
    }


    const response = await axios(config).then((response)=>{
        console.log(response.data, 'service success')
     
         
        return  response.data.message
 
    }).catch((error)=>{
     

        console.log(error.response.data.message[0], 'service error')
    
        if(error?.response?.data.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message[0] } )
 
        }

        else if(error?.response?.data.statusCode === 401){
            return rejectWithValue({ message: error?.response?.data?.message})

        }
       
    })

    return response
})








export const RegisterScheduleService = createAsyncThunk('registerScheduleService', async(data, {rejectWithValue}, ThunkAPI)=>{

      const token  = await  AsyncStorage.getItem('accessToken')
      const id = await AsyncStorage.getItem('userID')





    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/car-owner/service-request/schedule`,
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token 
        },
     
      
    }


    const response = await axios(config).then((response)=>{
        console.log(response.data, 'schedule success')
     
         
        return  response.data.message
 
    }).catch((error)=>{
     

        console.log(error.response.data.message[0], 'shedule error')
    
        if(error?.response?.data.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message[0] } )
 
        }

        else if(error?.response?.data.statusCode === 401){
            return rejectWithValue({ message: error?.response?.data?.message})

        }
       
    })

    return response
})












export const GetUserVehicles = createAsyncThunk('GetUserVehicle', async()=>{

   const token  = await  AsyncStorage.getItem('accessToken')
      const id = await AsyncStorage.getItem('userID')


    const {data} = await axios({
        meyhod:'get',
        url:`${BaseUrl}/car-owner/vehicles/${id}`,
           headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token 
        },
    })
    return data.data
})












const  InstantServiceSlice = createSlice({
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
        builders.addCase(GetUserVehicles.pending, (state, action)=>{
            state.loading = false;
        })

        builders.addCase(GetUserVehicles.fulfilled, (state, action)=>{
            state.loading = false;
         
            state.vehicles = action.payload
          
        })


        builders.addCase(GetUserVehicles.rejected, (state,action)=>{
            state.loading = false
          //  state.error = 'error fetching vehicles'
           
          
         
        })









         builders.addCase(RegisterInstantService.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(RegisterInstantService.fulfilled, (state, action)=>{
            state.loading = false;
         
            state.message = action.payload
          
        })


        builders.addCase(RegisterInstantService.rejected, (state,action)=>{
            state.loading = false
            state.error =action.payload.message
           
          
         
        })







           builders.addCase(RegisterScheduleService.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(RegisterScheduleService.fulfilled, (state, action)=>{
            state.loading = false;
         
            state.message = action.payload
          
        })


        builders.addCase(RegisterScheduleService.rejected, (state,action)=>{
            state.loading = false
            state.error =action.payload.message
           
          
         
        })






    },









  
})



export default InstantServiceSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = InstantServiceSlice.actions




