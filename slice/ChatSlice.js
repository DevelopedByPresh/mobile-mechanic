import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';


const BaseUrl = 'https://be-mobile-mech.fly.dev/api'



const initialState = {

    loading:false,
    message:null,
    error:null,
    roomId:null,
    messages:[]
 
}

export const StartChat = createAsyncThunk('start-chat', async(data, {rejectWithValue}, ThunkAPI)=>{
        const id = await AsyncStorage.getItem('userID')

    const config = {
        method:'post',
        data:data,
        url:`${BaseUrl}/chat?userId=${id}`,
        headers: { 'Content-Type': 'application/json' },
    }


    const response = await axios(config).then((response)=>{
          
        return  response.data.roomId
 
    }).catch((error)=>{

        console.log(error.response)
     
  
 
        if(error?.response?.data?.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
        }
         else if(error?.response?.status === 503){
            return rejectWithValue({ message: 'Network error, Please try again later!'})

        }

        
       
    })

    return response
})







export const FetchChatRoomMessage = createAsyncThunk('fetch-messages', async(chatId)=>{

    const token  = await  AsyncStorage.getItem('accessToken')

    const {data} = await axios({
        method:'get',
        url:`${BaseUrl}/chat/:${chatId}/messages?limit=50&skip=10`,
           headers: { 
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token 
        },
    })

    return data.data
})












const  ChatSlice = createSlice({
    name:'chat',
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
        builders.addCase(StartChat.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(StartChat.fulfilled, (state, action)=>{
            state.loading = false;
         
          //  state.message = action.payload
            state.roomId = action.payload
          
        })


        builders.addCase(StartChat.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })



            builders.addCase(FetchChatRoomMessage.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(FetchChatRoomMessage.fulfilled, (state, action)=>{
            state.loading = false;
         
          //  state.message = action.payload
            state.messages = action.payload
          
        })


        builders.addCase(FetchChatRoomMessage.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })










    },









  
})














export default ChatSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = ChatSlice.actions




