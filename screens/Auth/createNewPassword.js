
import {React, useState, useEffect} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Text, Modal, Alert,   Image, Pressable, ActivityIndicator, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"

import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import CheckBox from 'react-native-check-box'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stoploading, ClearMessage, ClearError, ResetPassword} from "../../slice/forgotPasswordSlice"
import { useSelector, useDispatch } from 'react-redux';
import { OtpInput } from "react-native-otp-entry";
import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { StatusBar } from 'expo-status-bar';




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
    const [modalVisible, setModalVisible] = useState(true);
    const [modalVisible2, setModalVisible2] = useState(true);
    const [inputError, setInputError] = useState('');
    const [confirmError, setConfirmError] = useState('')
    const [OtpError, setOtpError] = useState('')



      // useEffect(() => {
      //     if (internetState.isConnected === false) {
      //       Alert.alert(
      //         "No Internet Connection!",
      //         "Please check your Internet Connection.",
      //         [{ text: "Okay" }]
      //       );
      //     }
      //   }, [internetState.isConnected]);
        



    


    const handleClick =()=>{
      dispatch(ClearError())
      setInputError('')
      setConfirmError('')
      setOtpError('')

   }

   const handleClick2 =()=>{
     dispatch(ClearMessage())
     onChangePassword('')
     onChangeConfirmPassword('')
     onChangeOtp('')
     navigation.navigate('Login')
  
 
}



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
        setInputError('All fields are required!')
      }else if(password !== confirmPassword){
        setConfirmError(" Passwords don't match!")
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
     

<Modal
                    animationType="slide"
                    transparent={true}
                    visible={ message ? modalVisible2 : !modalVisible2}
                   >
                    <View style={styles.centeredView2}>
                      <View style={styles.modalView}>
          
                      <Icon name='check-circle'  size={scale(20)} style={{ color:'green'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:5}}>Successful!</Text>
                        <Text style={styles.modalText}> {message }</Text>
          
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
                    visible={ error || inputError || confirmError || OtpError  ? modalVisible : !modalVisible}
                   >
                    <View style={styles.centeredView}>
                      <View style={styles.modalView}>
          
                      <Icon2 name='error-outline'  size={scale(20)} style={{ color:'red'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:5}}>Failed!</Text>
                        <Text style={styles.modalText}> { inputError || confirmError || OtpError || error}</Text>
                      
                
          
                        <TouchableOpacity activeOpacity={0.7}  onPress={handleClick}>
                      <View style={styles.btn2}>
                          <Text style={{fontSize:scale(15), fontWeight:400, color:'white'}}>Dismiss</Text>
                        </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>


<ScrollView showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>


            <View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth -40, alignSelf:'center'}}>

                
  <Image source={require('../../images/ForgotPassword.png')} style={{width:scale(50), height:scale(50)}}/>
                 <Text style={{fontWeight:'bold', fontSize:scale(15), marginTop:scale(25)}}>Create New Password</Text>
                 <Text style={{ fontWeight:210, fontSize:scale(11),  marginTop:scale(20)}}> Your New Password must be different from   </Text>
                 <Text style={{ fontWeight:210, fontSize:scale(11), }}> your previously used password. </Text>



            </View>

    

<View style={{marginTop:scale(20), width:screenWidth -40, alignSelf:'center'}}>

  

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




        <View style={{marginTop:scale(40)}}>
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
        <Icon name={visible ? 'eye-off' : 'eye-outline'} style={{position:'absolute', right:23, top:43}} size={scale(16)} onPress={()=>setVisible(!visible)}/>
        <Text style={{marginLeft:20, marginTop:-5, color:'gray', fontSize:10}}>Min of 8 characters, uppercase, lowercase and numbers...</Text>

        </View>

      
              <View style={{marginTop:scale(30)}}>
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
              <Icon name={confirmVisible ? 'eye-off' : 'eye-outline'} style={{position:'absolute', right:23, top:43}} size={scale(16)} onPress={()=>setConfirmVisible(!confirmVisible)}/>
      
              </View>

              </View>


  <View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth -40, alignSelf:'center'}}>
  
  
         
                 <TouchableOpacity activeOpacity={0.8} onPress={HandleSubmit}>
              <View style={styles.btn}>
                  <Text style={{fontSize:scale(17), fontWeight:500, color:'white'}}>{ loading ? <ActivityIndicator size="small" color="white" /> : 'Confirm'}</Text>
                </View>
                </TouchableOpacity>
                </View>


                <View></View>
                <View></View>


       


       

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
        marginTop:scale(15),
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
        elevation:8,
        borderColor:'gray'
      },


    

    
 container: {
    flex: 1,
    // backgroundColor:'rgba(255, 0, 0, 0.2)',
  //   backgroundColor:'yellow',
      marginTop:scale(80),
         alignItems:'center'
  

  
  },


  
  centeredView2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
 backgroundColor:'rgba(0,0,0,0.4)'
    
  },



  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
 backgroundColor:'rgba(0,0,0,0.4)'
    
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