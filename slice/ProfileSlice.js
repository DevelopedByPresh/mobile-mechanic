import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from "jwt-decode";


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


export const UpdateProfile = createAsyncThunk('update-profile', async(data, {rejectWithValue}, ThunkAPI)=>{

    const token  = await  AsyncStorage.getItem('accessToken')

    const id = await AsyncStorage.getItem('userID')

   

   


    const config = {
        method:'patch',
        data:data,
        url:`${BaseUrl}/users/${id}`,
        headers: { 
           'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token 
        },
    }


    const response = await axios(config).then((response)=>{
        console.log(response.data)
          
        return  response.data.message
 
    }).catch((error)=>{
        console.log(error.response.data.statusCode, 'ggtt')
 
        if(error?.response?.data.statusCode === 400){
         return rejectWithValue({ message: error?.response?.data?.message[0]})
 
        }
        else if(error?.response?.data.statusCode === 401){
            return rejectWithValue({ message: error?.response?.data?.message})

        }
       
    })

    return response
})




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
     

        console.log(error.response.data, 'here2')
    
        if(error?.response?.data.status === 500){
         return rejectWithValue({ message: error?.response?.data?.message } )
 
        }

        else if(error?.response?.data.statusCode === 401){
            return rejectWithValue({ message: error?.response?.data?.message})

        }
       
    })

    return response
})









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
   

      console.log(error.response.data.message, 'here2')
      if(error?.response?.data.statusCode === 400){
       return rejectWithValue({ message: error?.response?.data?.message } )

      }

      else if(error?.response?.data.statusCode === 401){
        return rejectWithValue({ message: error?.response?.data?.message})

    }
     
  })

  return response
})











const  ProfileSlice = createSlice({
    name:'registerCarOwner',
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
        builders.addCase(UpdateProfile.pending, (state, action)=>{
            state.loading = true;
        })

        builders.addCase(UpdateProfile.fulfilled, (state, action)=>{
            state.loading = false;
         
            state.message = action.payload
          
        })


        builders.addCase(UpdateProfile.rejected, (state,action)=>{
            state.loading = false
            state.error = action.payload.message
           
          
         
        })









    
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



export default ProfileSlice.reducer

export const {Stoploading, ClearError, ClearMessage} = ProfileSlice.actions




