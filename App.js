import React, {useRef} from "react"

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, BackHandler, Platform, Text, View, Alert } from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import { useEffect, useState } from 'react';


import { Provider } from 'react-redux';

import Onboarding from './screens/on-boarding';
import OnboardingSwiper from './screens/on-boardingSwiper';
import Swiper1 from './screens/swiper1';
import Swiper2 from './screens/swiper2';
import GetStarted from './screens/GetStarted';






// Authentication
import SignUp from './screens/Auth/SignUp';
import Login from './screens/Auth/Login';
import ForgotPassword from "./screens/Auth/forgotPassword"
import VerifyEmail from './screens/Auth/verifyEmail';
import CreateNewPassword from "./screens/Auth/createNewPassword"
import SelectUser from './screens/selectUser';
import CreateProfile from "./screens/create-profile"


// Car Owner
import CarOwnerDashboard from "./screens/Car-Owner/Car-OwnerDashboard"
import CarOwnerNotification from './screens/Car-Owner/Car-OwnerNotification';
import Mechanics from './screens/Car-Owner/Mechanics';
import MechanicDetails from './screens/Car-Owner/MechanicDetails';
import RequestService from './screens/Car-Owner/Request-Service';
import Cancellation from "./screens/Car-Owner/CancellationReason"
import ScheduleServices from './screens/Car-Owner/ScheduleServices';
import SelectMechanic from './screens/Car-Owner/Select-Mechanic';
import Services from "./screens/Car-Owner/Services"
import CarOwnerProfileStep1 from './screens/Car-Owner/CarOwnerProfileStep1';
import CarOwnerProfileStep2 from './screens/Car-Owner/CarOwnerProfileStep2';
import InstantServices from './screens/Car-Owner/instantServices';
import ServicesDetails from './screens/Car-Owner/servicesDetails';
import CarOwnerProfile from './screens/Car-Owner/CarOwnerProfile';
import CarOwnerEditProfile from './screens/Car-Owner/CarOwnerEditProfile';
import CarOwnerSettings from './screens/Car-Owner/CarOwnerSettings'


// Mechanic

import MechanicDashboard from "./screens/Mechanic/Mechanic-Dashboard"
import MechanicNotification from "./screens/Mechanic/Mechanic-Notification"
import MechanicProfileStep1 from './screens/Mechanic/MechanicProfileStep1';
import MechanicProfileStep2 from './screens/Mechanic/MechanicProfileStep2';
import MechanicProfile from './screens/Mechanic/mechanicProfile';
import MechanicEditProfile from './screens/Mechanic/mechanicEditProfile';
import MechanicSettings from './screens/Mechanic/mechanicSettings';

// Chat

import ChatScreen from './screens/Chat/Chat';
import AllChat from "./screens/Chat/AllChat";
// import VideoCallScreen from './screens/Chat/VideoCallScreen';
// import VoiceCallScreen from './screens/Chat/VoiceCallScreen';

import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';

  // Expo Push Token: ExponentPushToken[rWjNk7Gje5YGskC7Mhd97p]

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";
import store from './store';








const Stack = createStackNavigator();



export default  function App() {

  const [expoPushToken, setExpoPushToken] = useState('');
  const notificationListener = useRef();
  const responseListener = useRef();
  const navigationRef = useRef();




// Allow notifications to show while app is foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});






async function registerForPushNotificationsAsync() {
  let token;

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      Alert.alert('Permission required', 'Push notifications need permission to work.');
      return;
    }

    token = (await Notifications.getExpoPushTokenAsync()).data;
  } else {
    Alert.alert('Error', 'Must use physical device for Push Notifications');
  }

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return token;
}




 useEffect(() => {
    // ✅ 1. Register and get token
    registerForPushNotificationsAsync().then(token => {
      setExpoPushToken(token);
      console.log("Expo Push Token:", token);

      // TODO: send `token` to your backend here (if needed)
    });

    // ✅ 2. Listen for notifications when app is foreground
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log("📬 Notification Received:", notification);
    });

    // ✅ 3. Handle user clicking the notification
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      console.log("📲 User tapped notification:", response);

      const data = response.notification.request.content.data;

      if (data?.screen) {
        navigationRef.current?.navigate(data.screen, data.params || {});
      }
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);














     const internetState  = useNetInfo();
       useEffect(() => {
         const onBackPress = () => {
           Alert.alert(
             'Exit App',
             'Do you want to exit?',
             [
               {
                 text: 'Cancel',
                 onPress: () => {
                   // Do nothing
                 },
                 style: 'cancel',
               },
               { text: 'YES', onPress: () => BackHandler.exitApp() },
             ],
             { cancelable: false }
           );
       
           return true;
         };
       
         const backHandler = BackHandler.addEventListener(
           'hardwareBackPress',
           onBackPress
         );
       
         return () => backHandler.remove();
       }, []);
     
     



  useEffect(() => {
      if (internetState.isConnected === false) {
        Alert.alert(
          "No Internet Connection!",
          "Please check your Internet Connection.",
          [{ text: "Okay" }]
        );
      }
    }, [internetState.isConnected]);
    
    








  return (
    
 

    <Provider store={store}>
       

       


      

 

    <NavigationContainer ref={navigationRef}>

    <Stack.Navigator screenOptions={{headerShown: false, navigationBarColor: 'gold' }}>

      <Stack.Screen name="OnBoardScreen" component={Onboarding} />
       <Stack.Screen name="Swiper1" component={ Swiper1} />
       <Stack.Screen name="Swiper2" component={ Swiper2} />
       <Stack.Screen name="GetStarted" component={ GetStarted} />

      {/* Authentication */}
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="VerifyEmail" component={VerifyEmail} />
      <Stack.Screen name="CreateNewPassword" component={CreateNewPassword} />
      <Stack.Screen name="SelectUser" component={SelectUser} />
      <Stack.Screen name="CreateProfile" component={CreateProfile} />


         {/* Car-Owner */}
        <Stack.Screen name="CarOwnerDashboard" component={CarOwnerDashboard}  />  
        <Stack.Screen name="CarOwnerNotification" component={CarOwnerNotification}  />  
        <Stack.Screen name="CarOwnerProfileStep1" component={CarOwnerProfileStep1}  />  
        <Stack.Screen name="CarOwnerProfileStep2" component={CarOwnerProfileStep2}  />  
        <Stack.Screen name="Mechanics" component={Mechanics}  />  
        <Stack.Screen name="MechanicDetails" component={MechanicDetails}  />  
        <Stack.Screen name="RequestService" component={RequestService}  />  
        <Stack.Screen name="Cancellation" component={Cancellation}  />  
        <Stack.Screen name="ScheduleServices" component={ScheduleServices}  />  
        <Stack.Screen name="SelectMechanic" component={SelectMechanic}  />  
        <Stack.Screen name="Services" component={Services}  /> 
        <Stack.Screen name="InstantServices" component={InstantServices}  /> 
        <Stack.Screen name="ServicesDetails" component={ServicesDetails}  /> 
        <Stack.Screen name="CarOwnerProfile" component={CarOwnerProfile}  /> 
        <Stack.Screen name="CarOwnerEditProfile" component={CarOwnerEditProfile}  /> 
        <Stack.Screen name="CarOwnerSettings" component={CarOwnerSettings}  /> 



        {/* Mechanic */}
        <Stack.Screen name="MechanicDashboard" component={MechanicDashboard}  />  
        <Stack.Screen name="MechanicNotification" component={MechanicNotification}  />  
        <Stack.Screen name="MechanicProfileStep1" component={MechanicProfileStep1}  />  
        <Stack.Screen name="MechanicProfileStep2" component={MechanicProfileStep2}  />  
        <Stack.Screen name="MechanicProfile" component={MechanicProfile}  />  
        <Stack.Screen name="MechanicEditProfile" component={MechanicEditProfile}  />  
        <Stack.Screen name="MechanicSettings" component={MechanicSettings}  />




        {/* Chat */}
        <Stack.Screen name="ChatScreen" component={ChatScreen}  />  
        <Stack.Screen name="AllChat" component={AllChat}  />  
        {/* <Stack.Screen name="VideoCallScreen" component={VideoCallScreen}  />  
        <Stack.Screen name="VoiceCallScreen" component={VoiceCallScreen}  />   */}

        
       
  


   

    </Stack.Navigator>
  </NavigationContainer>


  </Provider>
  );












  
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
