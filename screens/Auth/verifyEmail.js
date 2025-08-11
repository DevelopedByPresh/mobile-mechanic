
import {React, useState, useRef, useEffect} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Alert,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"


import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import CheckBox from 'react-native-check-box'
import { OtpInput } from "react-native-otp-entry";
import {  ClearMessage, ClearError, VerifyUserEmail} from "../../slice/verifyEmailSlice"
import {  ClearResendMessage, ClearResendError,  ResendOtp} from "../../slice/resendOTPSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Icon2 from 'react-native-vector-icons/MaterialIcons'

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";

import { scale, verticalScale,  } from 'react-native-size-matters'

import Toast from 'react-native-toast-message';
import { StatusBar } from 'expo-status-bar';





const VerifyEmail = ()=>{
        const navigation = useNavigation()
                const internetState  = useNetInfo();
    
        const dispatch = useDispatch()

        const error = useSelector((state)=>state.verify?.error)
        const message = useSelector((state)=>state.verify?.message)
        const loading = useSelector((state)=>state.verify?.loading)



        const OTPError = useSelector((state)=>state.resendOTP?.OtpError)
        const OtpMessage = useSelector((state)=>state.resendOTP?.OtpMessage)
        const OtpLoading = useSelector((state)=>state.resendOTP?.OtpLoading)


        const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

   
        const [email, setEmail] = useState('')
        const [otp, onChangeOtp] = useState('');
        const [otpError, setOtpError] = useState('');




        
        
               const RemoveError = ()=>{
                  dispatch(ClearError())
                  dispatch(ClearResendError())
                  setOtpError('')
                }
            
            
               
                 const showErrorToast = () => {
                   Toast.show({
                     type: 'error',
                     text1: '🚫   error',
                     text2: error || OTPError || otpError,
                     position:'top',
                     topOffset:scale(60),
                     onHide:()=>RemoveError(),
                   });
                 }
               
               
                 useEffect(()=>{
                  showErrorToast() 
                 },[error,  OTPError, otpError])
        
        
               
               
        const Success = ()=>{
        
          if(message){
                dispatch(ClearMessage())
                dispatch(ClearResendMessage())
              navigation.navigate('SelectUser')
        
          }else if(OtpMessage){
                 dispatch(ClearResendMessage())
          }
        
         
        
        }
        
        
        
        
                 
                 const showSuccessToast = () => {
                   Toast.show({
                     type: 'success',
                     text1: '✅  Successful',
                     text2: message || OtpMessage,
                     position:'top',
                     topOffset:70,
                     onHide:()=>Success(),
                   });
                 }
        
                 
               
                 useEffect(()=>{
                
                      showSuccessToast() 
                   
                
                
                 },[message, OtpMessage])
        





    



async function GetData(){
  const value = await  AsyncStorage.getItem('LoginEmail')
  setEmail(value)
}


useEffect(()=>{
GetData()
},[])


const HandleResendOtp = ()=>{
  const data = {email}

  if (internetState.isConnected === false) {
    Alert.alert(
      "No Internet Connection!",
      "Please check your Internet Connection.",
      [{ text: "Okay" }]
    );
  }else{
    dispatch(ResendOtp(data))
  }


}






    const handleVerifyEmail = ()=>{
    
      const data = {email, otp}

      if(otp === ''){
        setOtpError('please enter O.T.P')
      }else if (internetState.isConnected === false) {
        Alert.alert(
          "No Internet Connection!",
          "Please check your Internet Connection.",
          [{ text: "Okay" }]
        );}
        else{
          dispatch(VerifyUserEmail(data))
        }
        
 
      
      

    }



    








    return(
        <View style={styles.container}>

                     <StatusBar style='dark'  />


                    {error || OTPError || otpError  ? <Toast /> : ""  }
                 
                 
                              {message || OtpMessage ? <Toast /> : ""  }






   
     
   <View  style={{marginTop:scale(20)}}  >
       <TouchableOpacity activeOpacity={0.7}>
                   <Icon2 name="arrow-back" size={scale(25)} style={{paddingHorizontal:scale(20), }} onPress={()=>navigation.navigate('SignUp')}/>
   
   
                        </TouchableOpacity>
   
                 </View>
   





<ScrollView style={{width:screenWidth-40, alignSelf:'center'}} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>

<View style={{display:'flex', marginTop:scale(80), justifyContent:'center', alignItems:'center', width:screenWidth-40, alignSelf:'center'}}>
                 <Image source={require('../../images/VerifyEmail.png')} style={{width:scale(50), height:scale(50)}}/>
                 <Text style={{fontWeight:'bold', fontSize:scale(15), marginTop:scale(25)}}>Verify Email</Text>
                 <Text style={{fontWeight:scale(300), fontSize:scale(12), marginTop:scale(20)}}> We sent a verification code to</Text>

                 <View style={{ marginTop:scale(10), justifyContent:'center', alignItems:'center'}}>
                 <Text style={{fontWeight:600, fontSize:scale(12), color:'#f17a28'}}> {email} </Text>
                 </View>

                 <View style={{flexDirection:'row', gap:10, justifyContent:'center', alignItems:'center', width:screenWidth-40, alignSelf:'center'}}>

               

<Text style={{color:'black', fontWeight:300, fontSize:scale(11), paddingVertical:10}}> Wrong email?</Text>

<TouchableOpacity activeOpacity={0.6}>
   <Text style={{color:'#f17a28', fontWeight:600, fontSize:scale(12), paddingVertical:10}}>Change</Text>
</TouchableOpacity> 
</View>


               



                 </View>
             








           <OtpInput
            numberOfDigits={4}
            value={otp} 
            onTextChange={(text) => onChangeOtp(text)}
            type="numeric"


            theme={{
              containerStyle: styles.container1,
              pinCodeContainerStyle: styles.pinCodeContainer,
              pinCodeTextStyle: styles.pinCodeText,
              focusStickStyle: styles.focusStick,
              focusedPinCodeContainerStyle: styles.activePinCodeContainer,
              filledPinCodeContainerStyle: styles.filledPinCodeContainer,
            }}
          
          />
                 






<View style={{display:'flex', justifyContent:'center',  alignItems:'center',width:screenWidth-40, alignSelf:'center'}}>

<TouchableOpacity activeOpacity={0.7} onPress={handleVerifyEmail}>
            <View style={styles.btn}>
                <Text style={{fontSize:scale(17), fontWeight:scale(400), color:'white'}} >{ loading || OtpLoading ? <ActivityIndicator size="small" color="white" /> : 'Verify'}</Text>
              </View>
              </TouchableOpacity>

</View>

        





              <View style={{flexDirection:'row', marginTop:scale(20), gap:8, justifyContent:'center', alignItems:'center', width:screenWidth-40, alignSelf:'center'}}>


                
              <Text style={{color:'black', fontWeight:scale(400), textAlign:'center' }}> Didn't get the code? </Text> 

<TouchableOpacity><Text style={{color:'#f17a28', fontSize:scale(15), padding:scale(5),  textDecorationLine:'underline', textDecorationStyle:'solid', textDecorationColor:'black', fontWeight:400}} onPress={HandleResendOtp}>Resend Code</Text></TouchableOpacity> 



              </View>

              </ScrollView>

              
      </View>
    )
}



export default VerifyEmail



const styles = StyleSheet.create({



  filledPinCodeContainer:{
        borderColor:'black'


  },
  activePinCodeContainer:{
    borderColor:'#f17a28'
  },

  focusStick:{
    height:15,
    backgroundColor:'#f17a28'
    
  },

  container1:{
    display:'flex',
    justifyContent:'center',
    gap:20,
    marginTop:20,
    elevation:20

  },

  pinCodeContainer:{
    height:50

  },
  pinCodeText:{
    fontSize:20

  },

    
    btn:{
        height:scale(50),
        width:scale(300),
        backgroundColor:'#f17a28',
        marginTop:scale(40),
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
      //  elevation:13
        

    },

 

  
    
 container: {
    flex: 1,
   // backgroundColor: '#fff',
    marginTop:scale(20),
   // alignItems:'center'
  },



     
    
  btn2:{
    height:scale(45),
    marginLeft:scale(20),
    width:scale(250),
    backgroundColor:'#3b3b3b',
    marginTop:scale(10),
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center'
    

},




})