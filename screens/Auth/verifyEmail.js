
import {React, useState, useRef, useEffect} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Alert,  Modal, ActivityIndicator, Text, StatusBar, Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"


import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import CheckBox from 'react-native-check-box'
import { OtpInput } from "react-native-otp-entry";
import { Stoploading, ClearMessage, ClearError, VerifyUserEmail, ResendOtp} from "../../slice/SignUpSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Icon2 from 'react-native-vector-icons/MaterialIcons'

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'





const VerifyEmail = ()=>{
        const navigation = useNavigation()
                const internetState  = useNetInfo();
    
        const dispatch = useDispatch()

        const error = useSelector((state)=>state.signUp?.error)
        const message = useSelector((state)=>state.signUp?.message)
        const OtpMessage = useSelector((state)=>state.signUp?.OtpMessage)
        const loading = useSelector((state)=>state.signUp?.loading)


        const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

        const [modalVisible, setModalVisible] = useState(true);
        const [modalVisible2, setModalVisible2] = useState(true);
        const [email, setEmail] = useState('')
        const [otp, onChangeOtp] = useState('');
        const [otpError, setOtpError] = useState('');




    // useEffect(() => {
    //   if (internetState.isConnected === false) {
    //     Alert.alert(
    //       "No Internet Connection!",
    //       "Please check your Internet Connection.",
    //       [{ text: "Okay" }]
    //     );
    //   }
    // }, [internetState.isConnected]);
    
    



async function GetData(){
  const value = await  AsyncStorage.getItem('email')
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
        );}else{
          dispatch(VerifyUserEmail(data))
        }
        
 
      
      

    }



   
    const handleClick =()=>{
      dispatch(ClearError())
      setOtpError('')
       
}

const handleClick2 =()=>{
dispatch(ClearMessage())

if(message){
  navigation.navigate('Login')

  onChangeOtp('')
}
  
}
    








    return(
        <View style={styles.container}>

                 <StatusBar translucent/>




 
                 <Modal
                    animationType="slide"
                    transparent={true}
                    visible={ message || OtpMessage ? modalVisible2 : !modalVisible2}
                   >
                    <View style={styles.centeredView2}>
                      <View style={styles.modalView}>
          
                      <Icon name='check-circle'  size={scale(20)} style={{ color:'green'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:5}}>Successful!</Text>
                        <Text style={styles.modalText}> {message || OtpMessage }</Text>
          
                        <TouchableOpacity activeOpacity={0.7}  onPress={handleClick2}>
                      <View style={styles.btn2}>
                          <Text style={{fontSize:scale(15), fontWeight:400, color:'white'}}>Dismiss</Text>
                        </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>






                         
          <Modal
                    animationType="slide"
                    transparent={true}
                    visible={ error  || otpError  ? modalVisible : !modalVisible}
                   >
                    <View style={styles.centeredView}>
                      <View style={styles.modalView}>
          
                      <Icon2 name='error-outline'  size={scale(20)} style={{ color:'red'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:5}}>Email verification Failed!</Text>
                        <Text style={styles.modalText}> { otpError || error }</Text>
          
                        <TouchableOpacity activeOpacity={0.7}  onPress={handleClick}>
                      <View style={styles.btn2}>
                          <Text style={{fontSize:scale(15), fontWeight:400, color:'white'}}>Dismiss</Text>
                        </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>









<ScrollView style={{width:screenWidth-40, alignSelf:'center'}}>

<View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth-40, alignSelf:'center'}}>
                 <Image source={require('../../images/VerifyEmail.png')} style={{width:scale(50), height:scale(50)}}/>
                 <Text style={{fontWeight:'bold', fontSize:scale(15), marginTop:moderateScale(25)}}>Verify Email</Text>
                 <Text style={{fontWeight:moderateScale(300), fontSize:scale(12), marginTop:moderateScale(20)}}> We sent a verification code to</Text>

                 <View style={{ marginTop:moderateScale(10), justifyContent:'center', alignItems:'center'}}>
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
                <Text style={{fontSize:scale(17), fontWeight:moderateScale(400), color:'white'}} >{ loading ? <ActivityIndicator size="small" color="white" /> : 'Verify'}</Text>
              </View>
              </TouchableOpacity>

</View>

        





              <View style={{flexDirection:'row', marginTop:scale(20), gap:8, justifyContent:'center', alignItems:'center', width:screenWidth-40, alignSelf:'center'}}>


                
              <Text style={{color:'black', fontWeight:moderateScale(400), textAlign:'center' }}> Didn't get the code? </Text> 

<TouchableOpacity><Text style={{color:'#f17a28', fontSize:moderateScale(15), padding:moderateScale(5),  textDecorationLine:'underline', textDecorationStyle:'solid', textDecorationColor:'black', fontWeight:400}} onPress={HandleResendOtp}>Resend Code</Text></TouchableOpacity> 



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
        height:moderateScale(50),
        width:moderateScale(300),
        backgroundColor:'#f17a28',
        marginTop:moderateScale(40),
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
      //  elevation:13
        

    },

 

  
    
 container: {
    flex: 1,
   // backgroundColor: '#fff',
    marginTop:120,
    alignItems:'center'
  },



  centeredView2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
 backgroundColor:'rgba(0,0,0,0.1)'
    
  },

  
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
 backgroundColor:'rgba(0,0,0,0.1)'
    
  },
  modalView: {
    margin:scale( 20),
    position:'absolute',
    bottom:scale(-40),
    width:scale(370),
    height:scale(220),
    backgroundColor: '#182c25',
    borderRadius: 50,
    padding: scale( 35),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginTop: 10,
    textAlign: 'center',
    color:'white',
    
  },

     
    
  btn2:{
    height:moderateScale(45),
    marginLeft:moderateScale(20),
    width:moderateScale(250),
    backgroundColor:'#3b3b3b',
    marginTop:moderateScale(10),
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center'
    

},




})