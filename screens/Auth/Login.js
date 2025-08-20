
import { React, useState, useEffect } from 'react'

import { useNavigation } from '@react-navigation/native';

import { StatusBar } from 'expo-status-bar';

import { View, Alert, Platform, Button, BackHandler, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"

import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome6'
import Icon4 from 'react-native-vector-icons/FontAwesome6'


import { ClearMessage, ClearError, LoginUser } from "../../slice/loginSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import CheckBox from 'react-native-check-box'
import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import * as Location from 'expo-location';

import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';

import Toast from 'react-native-toast-message';


// import SystemNavigationBar from 'react-native-system-navigation-bar';









const Login = () => {
  const navigation = useNavigation()
  const dispatch = useDispatch()


  const internetState = useNetInfo();

  const error = useSelector((state) => state.login?.error)
  const message = useSelector((state) => state.login?.message)
  const loading = useSelector((state) => state.login?.loading)

  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)

  const [email, onChangeEmail] = useState('');
  const [password, onChangePassword] = useState('')
  const [visible, setVisible] = useState(true)
  const [isSelected, setSelection] = useState(false);
  const [isEnabled, setIsEnabled] = useState();
  const [role, setRole] = useState('')
  const [credentials, setCredentials] = useState({})



  //   if (internetState.isConnected === null) {
  //   return <ConnectionFallback />;
  // }










  useEffect(() => {
    const loadCredentials = async () => {
      try {
        const storedCredentials = await AsyncStorage.getItem('userCredentials');
        if (storedCredentials) {
          const parsedCredentials = JSON.parse(storedCredentials);
          setCredentials(parsedCredentials)
          //   console.log(credentials)


          // console.log('Auto-logging in with:', parsedCredentials);
        }
      } catch (error) {
        console.error('Error retrieving credentials:', error);
      }
    };
    loadCredentials();
  }, []);















  async function authenticateWithBiometrics() {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (hasHardware && isEnrolled) {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to log in',

      });

      if (result.success) {

        const storedCredentials = await AsyncStorage.getItem('userCredentials');
        if (storedCredentials) {
          const parsedCredentials = JSON.parse(storedCredentials);
          dispatch(LoginUser(parsedCredentials));
        }

        // dispatch(LoginUser(credentials))

      } else {
        // Biometric authentication failed or user cancelled
      }
    } else {
      Alert.alert(
        "Biometrics Not Supported!",
        "Your devices does not support Biometrics",
        [{ text: "Okay" }]
      );
    }
  }






  useEffect(() => {
    const loadSwitchState = async () => {
      try {
        const storedValue = await AsyncStorage.getItem('switchState');
        if (storedValue !== null) {
          setIsEnabled(JSON.parse(storedValue));
        }
      } catch (error) {
        console.error('Error loading switch state:', error);
      }
    };
    loadSwitchState();
  }, []);






  const Clear = () => {
    dispatch(ClearError())
  }




  const showToast = () => {
    Toast.show({
      type: 'error',
      text1: '🚫  error',
      text2: error,
      position: 'top',
      topOffset: 60,
      onHide: () => Clear()
    });
  }


  useEffect(() => {
    showToast()
  }, [error])





  useEffect(() => {
    GetRole()

  }, [])



  async function GetRole() {
    const value = await AsyncStorage.getItem('accessToken')
    if (!value) return;
    const decoded = jwtDecode(value);
    const Role = decoded?.role
    AsyncStorage.setItem('role', Role)
    setRole(Role)



  }



  useEffect(() => {




    if (message && role === 'Car Owner') {
      dispatch(ClearMessage())
      navigation.navigate('CarOwnerDashboard')
      AsyncStorage.setItem('LoginEmail', email)



    } else if (message && role === 'Mechanic') {
      dispatch(ClearMessage())
      navigation.navigate('MechanicDashboard')
      AsyncStorage.setItem('LoginEmail', email)


    } else if (message && role === "Ungrouped") {
      dispatch(ClearMessage())
      navigation.navigate('SelectUser')
      AsyncStorage.setItem('LoginEmail', email)



    }



  }, [message])



















  const HandleSubmit = (e) => {

    const data = { email, password }
    if (internetState.isConnected === false) {
      Alert.alert(
        "No Internet Connection!",
        " Please check your Internet Connection.",
        [{ text: "Okay" }]
      );


    } else {
      dispatch(LoginUser(data))
    }





  }















  return (


    <View style={styles.container}>
      <StatusBar style='light' />




      <View style={{ backgroundColor: '#f17a28', height: scale(200) }}>



        <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: scale(25) }}>
          <Image source={require('../../images/logo.png')} style={{ width: scale(100), height: scale(100), }} />
          <Text style={{ color: 'white', fontSize: scale(15), fontWeight: 'bold', marginTop: scale(-15) }}>Welcome Back!</Text>
          <Text style={{ color: 'white', paddingVertical: scale(2), fontSize: scale(12) }}>Log in to your account</Text>

        </View>

        {error && <Toast />}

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



        <View style={{ display: 'flex', marginTop: scale(20), justifyContent: 'center', alignItems: 'center', width: screenWidth - 40, alignSelf: 'center' }}>


          <View style={styles.searchContainer}>
            <TextInput
              placeholder="Enter your email"
              style={styles.inputss}
              placeholderTextColor="#888"
              onChangeText={text => onChangeEmail(text)}
              value={email}

            />

          </View>



          <View style={[styles.searchContainer, { marginTop: scale(30) }]}>
            <TextInput
              placeholder="Enter your password.."
              style={styles.inputss}
              placeholderTextColor="#888"
              type="password"
              secureTextEntry={visible}
              onChangeText={text => onChangePassword(text)}
              value={password}
            />

            <Icon name={visible ? 'eye-off' : 'eye-outline'} style={styles.icon} size={scale(16)} onPress={() => setVisible(!visible)} />
          </View>



        </View>








        <View style={{ display: 'flex', justifyContent: 'space-between', flexDirection: 'row', paddingHorizontal: scale(20) }}>



          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: scale(23) }}>


          </View>

          <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={{ color: 'red', fontSize: scale(10), marginTop: scale(10), fontWeight: 'bold' }}>Forgot Password?</Text>

          </TouchableOpacity>









        </View>







        <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>


          <TouchableOpacity activeOpacity={0.8} onPress={HandleSubmit} >
            <View style={{
              height: scale(48),
              width: scale(300),
              backgroundColor: '#f17a28',
              marginTop: scale(25),
              borderRadius: 50,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',

              marginBottom: scale(20)
            }}>
              <Text style={{ fontSize: scale(17), fontWeight: 700, color: 'white' }}>{loading ? <ActivityIndicator size="small" color="white" /> : 'Login'}</Text>
            </View>
          </TouchableOpacity>





        </View>



        {isEnabled &&

          <View style={{ marginTop: scale(20), display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'row', gap: 20 }}>

            <View style={{ backgroundColor: 'black', borderColor: 'black', width: scale(100), height: scale(0.5) }}></View>
            <Text style={{ fontWeight: 400 }}>or Log in with</Text>
            <View style={{ backgroundColor: 'black', borderColor: 'black', width: scale(100), height: scale(0.5) }}></View>
          </View>}


        {isEnabled &&
          <TouchableOpacity activeOpacity={0.5} onPress={authenticateWithBiometrics}>

            <View style={{ marginTop: scale(30), justifyContent: 'center', alignItems: 'center' }}>
              <Icon2 name="fingerprint" size={scale(50)} color="#f17a28" />
              <Text style={{ marginTop: scale(5), color: 'black', fontWeight: 500, fontSize: scale(14) }}>Fingerprint</Text>
            </View>

          </TouchableOpacity>}













        <View style={{ display: 'flex', marginTop: !isEnabled ? scale(120) : scale(40), marginBottom: scale(20), flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
          <Text style={{ color: 'black', fontSize: scale(11), fontWeight: 700, textAlign: 'center', }}> Don't Have an Account?</Text>

          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={{ color: '#f17a28', fontSize: scale(12), fontWeight: 700 }}>Sign Up</Text>
          </TouchableOpacity>


        </View>





      </ScrollView>


      <View style={{ height: scale(40), backgroundColor: 'white' }}></View>






    </View>

  )
}



export default Login



const styles = StyleSheet.create({




  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    height: scale(40),
    backgroundColor: '#fff',
    marginTop: scale(15)
  },
  inputss: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  icon: {
    marginLeft: 10,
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
    paddingHorizontal: 5


  },









})