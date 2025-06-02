
import {React, useState, useEffect} from 'react'

import { useNavigation} from '@react-navigation/native';

import { StatusBar } from 'expo-status-bar';

import {View, Alert, Platform, Button, BackHandler ,   Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"

import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'


import { Stoploading, ClearMessage, ClearError, LoginUser} from "../../slice/SignUpSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import CheckBox from 'react-native-check-box'
import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'



// import SystemNavigationBar from 'react-native-system-navigation-bar';




const Login = ()=>{
        const navigation = useNavigation()
        const dispatch = useDispatch()

        // SystemNavigationBar.setFitsSystemWindows();


        // SystemNavigationBar.setBarMode('dark');
        // SystemNavigationBar.setBarMode('dark', 'navigation');
    
            const internetState  = useNetInfo();

        const error = useSelector((state)=>state.signUp?.error)
        const message = useSelector((state)=>state.signUp?.message)
        const loading = useSelector((state)=>state.signUp?.loading)
        
    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

    const [email, onChangeEmail] = useState('');
    const [password, onChangePassword] = useState('')
    const [visible, setVisible] = useState(true)
    const [isSelected, setSelection] = useState(false);

   const [modalVisible, setModalVisible] = useState(true);
   const [modalVisible2, setModalVisible2] = useState(true);
   const [requiredError, setRequiredError] = useState('')
   const [role, setRole] = useState('')

  // console.log('role', role)

  //  useEffect(() => {
  //   const onBackPress = () => {
  //     Alert.alert(
  //       'Exit App',
  //       'Do you want to exit?',
  //       [
  //         {
  //           text: 'Cancel',
  //           onPress: () => {
  //             // Do nothing
  //           },
  //           style: 'cancel',
  //         },
  //         { text: 'YES', onPress: () => BackHandler.exitApp() },
  //       ],
  //       { cancelable: false }
  //     );
  
  //     return true;
  //   };
  
  //   const backHandler = BackHandler.addEventListener(
  //     'hardwareBackPress',
  //     onBackPress
  //   );
  
  //   return () => backHandler.remove();
  // }, []);


  
  

   useEffect(()=>{
    GetRole()
   },[])



   async function GetRole(){
    const value = await  AsyncStorage.getItem('accessToken')
       const decoded = jwtDecode(value);
       const Role = decoded?.role
       AsyncStorage.setItem('role', Role)
       setRole(Role)

       console.log(decoded)

     
  }






       



    const handleClick =()=>{
       dispatch(ClearError())
       setRequiredError('')

    }


  

    const handleClick2 =()=>{
       dispatch(ClearMessage())
       onChangeEmail('')
       onChangePassword('')

    


      //  navigation.navigate('SelectUser')

  


       AsyncStorage.getItem('registered').then((value)=>{
        if( role === 'Car Owner'){
                navigation.navigate('CarOwnerDashbaord')
                AsyncStorage.setItem('LoginEmail', email)
            
        } else if(role === 'Mechanic'){
          navigation.navigate('MechanicDashboard')
          AsyncStorage.setItem('LoginEmail', email)
      
  }else{
                navigation.navigate('SelectUser')
                AsyncStorage.setItem('LoginEmail', email)
         
    

        }
   })


    
   
  
}


   


    const HandleSubmit = (e)=>{
      e.preventDefault()

      const data = {email, password}


      if(email === '' && password === ''){
        setRequiredError('All fields are Required')
      }else if(internetState.isConnected === false){
        Alert.alert(
          "No Internet Connection!",
          " Please check your Internet Connection.",
          [{ text: "Okay" }]
        );

       
      }else{
        dispatch(LoginUser(data))
      }
    

   
    

    }

 
   
  


 








    return(

    
        <View style={styles.container}>
           <StatusBar translucent  />


          

        



             



          
          
<Modal
                    animationType="slide"
                    transparent={true}
                    visible={ message ? modalVisible2 : !modalVisible2}
                   >
                    <View style={styles.centeredView2}>
                      <View style={styles.modalView}>
          
                      <Icon name='check-circle'  size={scale(20)} style={{ color:'green'}} />
                        <Text style={{fontSize:17, fontWeight:'bold', color:'white', marginTop:5}}>Successful!</Text>
                        <Text style={styles.modalText}> {message}</Text>
          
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
                    visible={ error || requiredError  ? modalVisible : !modalVisible}
                   >
                    <View style={styles.centeredView}>
                      <View style={styles.modalView}>
          
                      <Icon2 name='error-outline'  size={scale(20)} style={{ color:'red'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:5}}>Login Failed!</Text>
                        <Text style={styles.modalText}> { error || requiredError}</Text>
                       
                      
                
          
                        <TouchableOpacity activeOpacity={0.7}  onPress={handleClick}>
                      <View style={styles.btn2}>
                          <Text style={{fontSize:20, fontWeight:400, color:'white'}}>Dismiss</Text>
                        </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>

       
            

<View style={{ backgroundColor: '#f17a28', height:scale(200) }}>
  
  <View style={{display:'flex', justifyContent:'center', alignItems:'center', marginTop:scale(25)}}>
           <Image source={require('../../images/logo.png')} style={{width:scale(100), height:scale(100), }}/>
           <Text style={{color:'white', fontSize:scale(15), fontWeight:'bold', marginTop:scale(-15)}}>Welcome Back!</Text>
           <Text style={{color:'white', paddingVertical:scale(2), fontSize:scale(12) }}>Log in to your account</Text>

  </View>

        <Svg
          height="80%"
          width="100%"
          viewBox="0 0 1402 220"
          style={{ position: 'absolute', top: 140 }}
        >
          <Path
            fill="#f17a28"
            d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />

         
        </Svg>
      </View>




     




        <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>








           

        <View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth-40, alignSelf:'center'}}>

    
        <View style={{marginTop:scale(20)}}>
            <Text style={{marginLeft:scale(16), fontWeight:400, fontSize:scale(9)}}>Email</Text>
        <TextInput
        placeholder='Enter email..'
        type="email"
     
          
        style={ styles.input}
        onChangeText={text => onChangeEmail(text)}
          value={email}
        />
       

        </View>



        <View style={{marginTop:scale(10)}}>
            <Text style={{marginLeft: scale(16), fontWeight:400, fontSize:scale(9)}}>Password</Text>
        <TextInput
        type="password"
        secureTextEntry={visible}
        placeholder= 'Enter your password..'
        autoCorrect={false}
        style={  styles.input}
          onChangeText={text => onChangePassword(text)}
          value={ password}
        />
        <Icon name={visible ? 'eye-off' : 'eye-outline'} style={{position:'absolute', right:scale(23), top:scale(35)}} size={scale(16)} onPress={()=>setVisible(!visible)}/>
       

        </View>


        </View>

        <View style={{ display:'flex',justifyContent:'space-between',  flexDirection:'row', paddingHorizontal:scale(20)}}>


            
<View style={{flexDirection:'row', justifyContent:'center',  gap:scale(23)}}>

<CheckBox
style={{flex: 1}}
onClick={()=>setSelection(!isSelected)}
isChecked={isSelected}
//  leftText={"CheckBox"}
/>
<Text style={{marginTop:scale(3), fontSize:scale(10)}}>Remember me</Text>


</View>

<TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate('ForgotPassword')}>
<Text style={{color:'red', fontSize:scale(10), fontWeight:'bold'}}>Forgot Password?</Text>

</TouchableOpacity>









</View>



 

{/* 
 <View style={{display:'flex', justifyContent:'center', alignItems:'center'}}>

        <TouchableOpacity activeOpacity={0.8} onPress={HandleSubmit}>
            <View style={styles.btn}>
                <Text style={{fontSize:scale(20), fontWeight:700, color:'white'}}>{ loading ? <ActivityIndicator size="large" color="white" /> : 'Login'}</Text>
              </View>
              </TouchableOpacity> 

              </View>       */}



        

  <TouchableOpacity activeOpacity={0.7}   onPress={() => navigation.navigate('MechanicDashboard')}>
            <View style={styles.btn}>
                <Text style={{fontSize:22, fontWeight:400, color:'white'}}>{ loading ? <ActivityIndicator size="large" color="white" /> : 'Login'}</Text>
              </View>
              </TouchableOpacity>      


              <View style={{marginTop:scale(50), display:'flex', justifyContent:'center', alignItems:'center', flexDirection:'row', gap:20}}>

                <View style={{backgroundColor:'black', borderColor:'black', width:scale(100), height:scale(0.5)}}></View>
                <Text style={{fontWeight:400}}>or Log in with</Text>
                <View style={{backgroundColor:'black', borderColor:'black', width:scale(100), height:scale(0.5)}}></View>
              </View>

              <View style={{textAlign:'center', alignItems:'center', justifyContent:'center', flexDirection:'row', marginTop:scale(20), gap:30}}>
                <TouchableOpacity activeOpacity={0.5}>
                <Image source={{uri:'data:image/png;base64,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'}} style={{width:40, height:40}}/>


                </TouchableOpacity >

                <TouchableOpacity activeOpacity={0.5}>
                <Image source={{uri:'data:image/png;base64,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'}} style={{width:30, height:30}}/>

                    
                    </TouchableOpacity>
         
              </View>

              <View style={{display:'flex', marginTop:scale(30), flexDirection:'row', justifyContent:'center', alignItems:'center', gap:10}}>
              <Text style={{color:'black', fontSize:scale(11), fontWeight:700, textAlign:'center',}}> Don't Have an Account?</Text> 

                <TouchableOpacity onPress={()=>navigation.navigate('SignUp')}>
                  <Text style={{color:'#f17a28', fontSize:scale(12),  fontWeight:700}}>Sign Up</Text>
                </TouchableOpacity> 
    

              </View>

             

    
    
        </ScrollView>




      </View>

    )
}



export default Login



const styles = StyleSheet.create({

   
    
  btn2:{
    height:scale(45),
    marginLeft:scale(20),
    width:scale(250),
    backgroundColor:'#3b3b3b',
    marginTop:scale(15),
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center',
    elevation:20
    

},

    
    btn:{
        height:scale(45),
        width:scale(310),
        backgroundColor:'#f17a28',
        marginTop:40,
        borderRadius:10,
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
      // elevation:5
        

    },

    input: {
        height: scale(40),
        margin:scale(12),
        padding: 10,
        width:scale(310),
        borderRadius:10,
        borderWidth: 0.6,
        backgroundColor:'#F2F3F5',
        elevation:10,
        borderColor:'gray'
     

      },

      ErrorInput: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        borderRadius:10,
        borderColor:'red'
     

      },

    svgCurve: {
        position: 'absolute',
        width: Dimensions.get('window').width
      },

    
 container: {
    flex: 1,
    backgroundColor: '#fff',
    
  },
  headerContainer: {
    marginTop: scale(30),
    marginHorizontal: 10,
    paddingHorizontal:5

   
  },


  centeredView2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
 backgroundColor:'rgba(27, 27, 27, 0.5)'
  },
    


  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
 backgroundColor:'rgba(0,0,0,0.4)'
    
  },
  modalView: {
    margin: 20,
    position:'absolute',
    bottom:-50,
    width:440,
    height:250,
    backgroundColor: '#182c25',
    borderRadius: 50,
    padding: 35,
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







})