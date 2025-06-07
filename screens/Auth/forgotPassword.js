
import {React, useEffect, useState} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Text, Modal, Alert,  Image, TouchableOpacity, ActivityIndicator, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"

import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import CheckBox from 'react-native-check-box'
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Stoploading, ClearMessage, ClearError, SendEmail} from "../../slice/forgotPasswordSlice"
import { useSelector, useDispatch } from 'react-redux';
import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import { StatusBar } from 'expo-status-bar';





const ForgotPassword = ()=>{
        const navigation = useNavigation()
         const internetState  = useNetInfo();

        const dispatch = useDispatch()

        const error = useSelector((state)=>state.forgotPassword?.error)
        const message = useSelector((state)=>state.forgotPassword?.message)
        const loading = useSelector((state)=>state.forgotPassword?.loading)
   
         const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
    const [email, onChangeEmail] = useState('');
    const [modalVisible, setModalVisible] = useState(true);
    const [modalVisible2, setModalVisible2] = useState(true);
    const [emailError, setEmailError] = useState('');



    
          // useEffect(() => {
          //     if (internetState.isConnected === false) {
          //       Alert.alert(
          //         "No Internet Connection!",
          //         "Please check your Internet Connection.",
          //         [{ text: "Okay" }]
          //       );
          //     }
          //   }, [internetState.isConnected]);
            
    




   

    const HandleSubmit = ()=>{
      AsyncStorage.setItem('forgotPasswordEmail', email)

      const data = {email}

      if(email === ''){
        setEmailError('Email is required!')
      }else if(internetState.isConnected === false) {
          Alert.alert(
            "No Internet Connection!",
            "Please check your Internet Connection.",
            [{ text: "Okay" }]
          );
        } else{
        dispatch(SendEmail(data))
      }
    }




    const handleClick =()=>{
      dispatch(ClearError())
      setEmailError('')

   }

   const handleClick2 =()=>{
     dispatch(ClearMessage())
     onChangeEmail('')
     navigation.navigate('CreateNewPassword')
  
 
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
                    visible={ error || emailError  ? modalVisible : !modalVisible}
                   >
                    <View style={styles.centeredView}>
                      <View style={styles.modalView}>
          
                      <Icon2 name='error-outline'  size={scale(20)} style={{ color:'red'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:5}}>Failed!</Text>
                        <Text style={styles.modalText}> { emailError || error}</Text>
                      
                
          
                        <TouchableOpacity activeOpacity={0.7}  onPress={handleClick}>
                      <View style={styles.btn2}>
                          <Text style={{fontSize:scale(15), fontWeight:400, color:'white'}}>Dismiss</Text>
                        </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>





<ScrollView  showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>


  
<View  >
    <TouchableOpacity activeOpacity={0.7}>
                <Icon2 name="arrow-back" size={scale(25)} style={{paddingHorizontal:scale(20), }} onPress={()=>navigation.navigate('Login')}/>


                     </TouchableOpacity>

</View>

       


<View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth -40, alignSelf:'center'}}>

<Image source={require('../../images/ForgotPassword.png')} style={{width:scale(60), height:scale(60)}}/>
                 <Text style={{fontWeight:'bold', fontSize:scale(15), marginTop:scale(25)}}>Forgot Passoword</Text>
                 <Text style={{fontWeight:300, fontSize:scale(11), marginTop:scale(20)}}> {'Enter the email address associated with your \n   account  to receive a verification code.'} </Text>

</View>
          











           <View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth -40, alignSelf:'center'}}>
              
            
        <View style={{marginTop:scale(30)}}>
            <Text style={{marginLeft:scale(18), fontWeight:400, fontSize:scale(11)}}>Email</Text>
        <TextInput
        placeholder='Enter email..'
        type="email"
          
          style={styles.input}
          onChangeText={onChangeEmail}
          value={email}
        />

        </View>
        </View>   




<View style={{display:'flex', justifyContent:'center', alignItems:'center'}}>


       
               <TouchableOpacity activeOpacity={0.9} onPress={HandleSubmit}>
            <View style={styles.btn}>
                <Text style={{fontSize:scale(17), fontWeight:500, color:'white'}}>{ loading ? <ActivityIndicator size="small" color="white" /> : 'Send'}</Text>
              </View>
              </TouchableOpacity>
              </View>


        







</ScrollView>




      </View>
    )
}



export default ForgotPassword



const styles = StyleSheet.create({

  headerContainer: {
    marginTop:scale( 40),
    marginHorizontal: 10,

   
  },
    
  btn:{
    height:scale(45),
    width:scale(300),
    backgroundColor:'#f17a28',
    marginTop:scale(40),
    borderRadius:50,
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
 //  elevation:5
    

},


    input: {
        height:scale(40),
        margin: 12,
        padding: 10,
        borderRadius:10,
        width:scale(310),
        borderWidth: 0.6,
        backgroundColor:'#F2F3F5',
        elevation:7,
        borderColor:'gray'
      },

  
    
 container: {
    flex: 1,
   // backgroundColor: '#fff',
    marginTop:scale(130),
    alignItems:'center',
    paddingHorizontal:scale(10)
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