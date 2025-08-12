
import {React, useState, useEffect} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Text, Modal, Alert,   Image, Pressable, ActivityIndicator, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"

import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import CheckBox from 'react-native-check-box'
import AsyncStorage from '@react-native-async-storage/async-storage';
import {  ClearMessage, ClearError, ResetPassword} from "../../slice/forgotPasswordSlice"
import { useSelector, useDispatch } from 'react-redux';
import { OtpInput } from "react-native-otp-entry";
import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { StatusBar } from 'expo-status-bar';

import Toast from 'react-native-toast-message';




const CreateNewPassword = ()=>{
        const navigation = useNavigation()
         const internetState  = useNetInfo();

        const dispatch = useDispatch()

        const error = useSelector((state)=>state.forgotPassword?.error)
        const message = useSelector((state)=>state.forgotPassword?.message)
        const loading = useSelector((state)=>state.forgotPassword?.loading)

         const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

    const [password, onChangePassword] = useState('')
    const [confirmPassword, onChangeConfirmPassword] = useState('')
    const [confirmVisible, setConfirmVisible] = useState(true)
    const [isSelected, setSelection] = useState(false);
    const [otp, onChangeOtp] = useState('');
    const [visible, setVisible] = useState(true)
    const [email, setEmail] = useState('');
 

    const [confirmError, setConfirmError] = useState('')
    const [OtpError, setOtpError] = useState('')
    const [inputError, setInputError] = useState('')




       const RemoveError = ()=>{
          dispatch(ClearError())
          setConfirmError('')
          setOtpError('')
          setInputError('')
        }
    
    
       
         const showErrorToast = () => {
           Toast.show({
             type: 'error',
             text1: '🚫   error',
             text2: error || confirmError|| OtpError || inputError,
             position:'top',
             topOffset:scale(10),
             onHide:()=>RemoveError(),
           });
         }
       
       
         useEffect(()=>{
          showErrorToast() 
         },[error,  confirmError, OtpError, inputError])


       
       
const Success = ()=>{

  if(message){
        dispatch(ClearMessage())
      navigation.navigate('Login')

  }

 

}




         
         const showSuccessToast = () => {
           Toast.show({
             type: 'success',
             text1: '✅  Successful',
             text2: message,
             position:'top',
             topOffset:10,
             onHide:()=>Success(),
           });
         }

         
       
         useEffect(()=>{
        
              showSuccessToast() 
           
        
        
         },[message])


 


  



    async function GetData(){
      const value = await  AsyncStorage.getItem('forgotPasswordEmail')
      setEmail(value)
    }
    
    
    useEffect(()=>{
    GetData()
    },[])


    const HandleSubmit=()=>{

      const data = {email, otp, password}

      if( password === '' && confirmPassword === ''){
        setInputError('Please enter new Password!')
      }else if(password !== confirmPassword){
        setConfirmError("Passwords don't match!")
      } else if(otp === ''){
        setOtpError('please enter O.T.P')
      } else if (internetState.isConnected === false) {
        Alert.alert(
          "No Internet Connection!",
          "Please check your Internet Connection.",
          [{ text: "Okay" }]
        );
      } else {
        dispatch(ResetPassword(data))
      }

    }








    return(
        <View style={styles.container}>
          <StatusBar style='dark'  />


              <View style={{zIndex: 999,}}>

             
            {error || confirmError || OtpError || inputError ? <Toast /> : ""  }


             {message ? <Toast /> : ""  }
              </View>
     




<ScrollView showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>


            <View style={{display:'flex', justifyContent:'center', marginTop:scale(30), alignItems:'center', width:screenWidth -40, alignSelf:'center'}}>

                
  <Image source={require('../../images/ForgotPassword.png')} style={{width:scale(50), height:scale(50)}}/>
                 <Text style={{fontWeight:'bold', fontSize:scale(15), marginTop:scale(15)}}>Create New Password</Text>
                 <Text style={{ fontWeight:210, fontSize:scale(10),  marginTop:scale(10)}}> Your New Password must be different from   </Text>
                 <Text style={{ fontWeight:210, fontSize:scale(10), }}> your previously used password. </Text>



            </View>

    

<View style={{marginTop:scale(5), width:screenWidth -40, alignSelf:'center'}}>

  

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

</View>



 
<View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth -40, alignSelf:'center'}}>




        <View style={{marginTop:scale(20)}}>
            <Text style={{marginLeft:scale(16), fontWeight:400, fontSize:scale(9)}}> New Password</Text>
        <TextInput
        type="password"
        placeholder= "Password.."
        secureTextEntry={visible}
        autoCorrect={false}
  
          
          style={styles.input}
          onChangeText={onChangePassword}
          value={password}
        />
        <Icon name={visible ? 'eye-off' : 'eye-outline'} style={{position:'absolute', right:scale(23), top:scale(33)}} size={scale(16)} onPress={()=>setVisible(!visible)}/>
        <Text style={{marginLeft:20, marginTop:-5, color:'gray', fontSize:10}}>Min of 8 characters, uppercase, lowercase and numbers...</Text>

        </View>

      
              <View style={{marginTop:scale(40)}}>
                  <Text style={{marginLeft:scale(13), fontWeight:400, fontSize:scale(9)}}> Confirm New Paswword</Text>
              <TextInput
              type="password"
              placeholder= "confirm new Password.."
              secureTextEntry={confirmVisible}
              autoCorrect={false}
        
                style={styles.input}
                onChangeText={onChangeConfirmPassword}
                value={ confirmPassword }
              />
              <Icon name={confirmVisible ? 'eye-off' : 'eye-outline'} style={{position:'absolute', right:scale(23), top:scale(33)}} size={scale(16)} onPress={()=>setConfirmVisible(!confirmVisible)}/>
      
              </View>

              </View>


  <View style={{display:'flex', justifyContent:'center', marginTop:scale(80), marginBottom:scale(20), alignItems:'center',  alignSelf:'center'}}>
  
  
         
                 <TouchableOpacity activeOpacity={0.8} onPress={HandleSubmit}>
              <View style={styles.btn}>
                  <Text style={{fontSize:scale(17), fontWeight:500, color:'white'}}>{ loading ? <ActivityIndicator size="small" color="white" /> : 'Confirm'}</Text>
                </View>
                </TouchableOpacity>
                </View>


              


       


       

              </ScrollView>




      </View>
    )
}



export default CreateNewPassword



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
marginTop:20

},

pinCodeContainer:{
height:50

},
pinCodeText:{
fontSize:20

},

    
    btn:{
        height:scale(45),
        width:scale(300),
        backgroundColor:'#f17a28',
        marginTop:scale(50),
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
       // elevation:15
        

    },


    
    
    btn2:{
        height:scale(45),
        marginLeft:scale(20),
        width:scale(280),
        backgroundColor:'#f17a28',
        marginTop:scale(10),
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center'
        

    },

    input: {
        height:scale(40),
        margin: 12,
        padding: 10,
        borderRadius:10,
        width:scale(310),

        borderWidth: 0.2,
        backgroundColor:'#F2F3F5',
        elevation:3,
        borderColor:'gray'
      },


    

    
 container: {
    flex: 1,
    // backgroundColor:'rgba(255, 0, 0, 0.2)',
  //   backgroundColor:'yellow',
      marginTop:scale(50),
         alignItems:'center'
  

  
  },

     
    
  btn2:{
    height:45,
    marginLeft:20,
    width:280,
    backgroundColor:'#3b3b3b',
    marginTop:10,
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center'
    

},



})