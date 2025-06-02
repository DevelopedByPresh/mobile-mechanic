import { StatusBar } from 'expo-status-bar';
import { StyleSheet, BackHandler, Text, View, Alert } from 'react-native';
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
import VerifyForgotPasswordEmail from "./screens/Auth/forgotPasswordVerify"
import CreateProfile from "./screens/create-profile"

// Car Owner
import CarOwnerDashbaord from "./screens/Car-Owner/Car-OwnerDashboard"
import CarOwnerNotification from './screens/Car-Owner/Car-OwnerNotification';
import Mechanics from './screens/Car-Owner/Mechanics';
import MechanicDetails from './screens/Car-Owner/MechanicDetails';
import RequestService from './screens/Car-Owner/Request-Service';
import Cancellation from "./screens/Car-Owner/CancellationReason"
import ScheduleServices from './screens/Car-Owner/ScheduleServices';
import SelectMechanic from './screens/Car-Owner/Select-Mechanic';
import Services from "./screens/Car-Owner/Services"


// Mechanic

import MechanicDashboard from "./screens/Mechanic/Mechanic-Dashboard"
import MechanicNotification from "./screens/Mechanic/Mechanic-Notification"







import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";





import store from './store';
import  AsyncStorage  from '@react-native-async-storage/async-storage';







const Stack = createStackNavigator();








export default  function App() {





    
 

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
       

       


      

 

    <NavigationContainer>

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
      <Stack.Screen name="VerifyForgotPasswordEmail" component={VerifyForgotPasswordEmail} />
      <Stack.Screen name="CreateProfile" component={CreateProfile} />


         {/* Car-Owner */}
        <Stack.Screen name="CarOwnerDashbaord" component={CarOwnerDashbaord}  />  
        <Stack.Screen name="CarOwnerNotification" component={CarOwnerNotification}  />  
        <Stack.Screen name="Mechanics" component={Mechanics}  />  
        <Stack.Screen name="MechanicDetails" component={MechanicDetails}  />  
        <Stack.Screen name="RequestService" component={RequestService}  />  
        <Stack.Screen name="Cancellation" component={Cancellation}  />  
        <Stack.Screen name="ScheduleServices" component={ScheduleServices}  />  
        <Stack.Screen name="SelectMechanic" component={SelectMechanic}  />  
        <Stack.Screen name="Services" component={Services}  /> 


        {/* Mechanic */}
        <Stack.Screen name="MechanicDashboard" component={MechanicDashboard}  />  
        <Stack.Screen name="MechanicNotification" component={MechanicNotification}  />  

        
       
  


   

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
