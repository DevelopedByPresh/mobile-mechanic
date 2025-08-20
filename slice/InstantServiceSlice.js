import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';



const BaseUrl = 'https://be-mobile-mech.fly.dev/api'



const initialState = {

    vehicles:[],
    loading:false,
    message:null,
    error:null,
    mechanics:[]
 
}












export const RegisterInstantService = createAsyncThunk('registerInstantService', async(data, {rejectWithValue}, ThunkAPI)=>{

      const token  = await  AsyncStorage.getItem('accessToken')
      const id = await AsyncStorage.getItem('userID')





    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/request/instant`,
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token 
        },
     
      
    }


    const response = await axios(config).then((response)=>{
     
       // console.log(response.data.data.mechanics, 'service success2')
     
     
         
        return  response.data

 
    }).catch((error)=>{

     

    
    
        if(error?.response?.data?.statusCode === 400){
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
         
            state.message = action.payload.message
            state.mechanics = action.payload.data.mechanics

         
          
        })


        builders.addCase(RegisterInstantService.rejected, (state,action)=>{
            state.loading = false
            state.error =action.payload.message
           
           
          
         
        })












    },









  
})



export default InstantServiceSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = InstantServiceSlice.actions




