
import {View, Alert,  Platform,  Modal,  StyleSheet, Text, ImageBackground, Image, SafeAreaView}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import { StatusBar } from 'expo-status-bar';

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";
import React, {useState, useEffect} from 'react'

import AsyncStorage from '@react-native-async-storage/async-storage';


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import { StoreData, GetData } from './storageHelper';

import * as NavigationBar from 'expo-navigation-bar'



const HAS_LAUNCHED = 'HAS_LAUNCHED'


const Onboarding = ()=>{





    
    const internetState  = useNetInfo();

    const navigation = useNavigation()

    const [hasLaunchedApp, sethasLaunchedApp] = useState(false)

    // NavigationBar.setBackgroundColorAsync("black")




    useEffect(()=>{
        const getData = async ()=>{
            const hasLaunched = await  GetData(HAS_LAUNCHED);
            if(hasLaunched){
                sethasLaunchedApp(true)
                console.log(hasLaunchedApp)

        setTimeout(()=>{
            navigation.navigate('Login')
         }, 3000)

                
                
            }
            else{
                await StoreData(HAS_LAUNCHED, 'true')

                console.log(hasLaunchedApp, 'me')

                
        setTimeout(()=>{
            navigation.navigate('Swiper1')
         }, 3000)
            }
        }

        getData().catch((error)=>{console.log(error)})
    },[])


    
  











    return(


   
      

        <View style={{flex:1, backgroundColor:'black', display:'flex', justifyContent:'center', alignItems:'center'}}>
               <StatusBar style="light"  />
        <Image source={require('../images/logo.png')} style={{width:scale(150), height:scale(150)}}/>

   


    </View>
 

    // "#87CEEB"




    
      
    )





}


export default Onboarding


const styles = StyleSheet.create({

    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        marginTop:30

    }

    
})
