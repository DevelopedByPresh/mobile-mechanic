import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";



const BaseUrl = 'https://be-mobile-mech.fly.dev/api'


const initialState = {
    message:null,
    error:null,
    loading:false
}






export const SignInWithGoogle = createAsyncThunk('googleSignIn', async()=>{
    const {data} = await axios({
        method:'get',
        url:`${BaseUrl}/auth/google-auth`,
     headers: { 'Content-Type': 'application/json' },

    })

  

    return data
})





export const GoogleSignInSlice = createSlice({
    name:'googleSignIn',
    initialState,

    reducers:{

        ClearError:(state, action)=>{
            state.error = null
        },
        ClearMessage:(state, action)=>{
            state.message = null
        }


    },

    extraReducers:(builders)=>{
        builders.addCase(SignInWithGoogle.pending, (state, action)=>{
            state.loading = true
        })

        builders.addCase(SignInWithGoogle.fulfilled, (state, action)=>{
            state.loading = false
            state.message = action.payload.message
        })

        builders.addCase(SignInWithGoogle.rejected, (state, action)=>{
            state.loading = false,
            state.error = action.payload.message
        })
    }
})



export default GoogleSignInSlice.reducer

export const {ClearError, ClearMessage} = GoogleSignInSlice.actions