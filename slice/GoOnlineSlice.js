import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'


// https://be-mobile-mech.fly.dev/api/user?userId=677911578ea2270140186ef7&role=mechanic&coordinates=%5B7.5344%2C2.4792%5D


const BaseUrl = 'https://be-mobile-mech.fly.dev/api'


const initialState = {
    loading:false,
    error:null,
    message:null
}







export const GoOnline = createAsyncThunk('GoOnline', async()=>{

   const token  = await  AsyncStorage.getItem('accessToken')
      const id = await AsyncStorage.getItem('userID')
      const role = 'mechanic'


    const {data} = await axios({
        meyhod:'get',
        url:`${BaseUrl}/user?userId=${id}&role=${role}&coordinates=`,
           headers: { 
            'Content-Type': 'application/json',
          //  'Authorization': 'Bearer ' + token 
        },
    })
    return data.data
})












export const GoOnlineSlice = createSlice({
    name:'goOnline',
    initialState,

    reducers:{
        ClearError:(state, action)=>{
            state.error = null
        },
        ClearMessage :(state,action)=>{
            state.message = null
        }
    },

    extraReducers:(builders)=>{

      

        
    }
})