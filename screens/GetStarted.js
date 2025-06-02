
import {View, Alert,   Modal,  StyleSheet, Text, ImageBackground, Image, SafeAreaView, TouchableOpacity}from 'react-native';

import { useNavigation} from '@react-navigation/native';

import { StatusBar } from 'expo-status-bar';

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";
import React, {useState, useEffect} from 'react'

import AsyncStorage from '@react-native-async-storage/async-storage';


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import { StoreData, GetData } from './storageHelper';

import * as NavigationBar from 'expo-navigation-bar'
import Icon from 'react-native-vector-icons/FontAwesome6'



const HAS_LAUNCHED = 'HAS_LAUNCHED'


const GetStarted = ()=>{

    
    const internetState  = useNetInfo();

    const navigation = useNavigation()

    const [hasLaunchedApp, sethasLaunchedApp] = useState(false)

  
    
  











    return(


        <ImageBackground source={require('../images/image2.png')} style={{flex:1}}>
              <StatusBar style="light"  />
       <Text style={{  color:'white', paddingHorizontal:scale(20), marginTop:scale(420), fontSize:scale(15), fontWeight:'bold'}}>Convenient Scheduling and </Text>
       <Text style={{  color:'white', paddingHorizontal:scale(20), marginTop:scale(2), fontSize:scale(15), fontWeight:'bold'}}>Service Request </Text>
        <Text style={{  paddingHorizontal:scale(20), marginTop:scale(20),   color:'white', fontSize:scale(11), fontWeight:500}}>Easily Schedule Services, review Profiles and</Text>  
        <Text style={{  paddingHorizontal:scale(20), marginTop:scale(3),   color:'white', fontSize:scale(11), fontWeight:500}}>keep your car in top shape effortlessly. </Text>  



        <View style={{marginTop:scale(80),  flexDirection:'row', justifyContent:'center', alignItems:'center'}}>


            <TouchableOpacity activeOpacity={0.7}  onPress={()=>navigation.navigate('SignUp')}>
    <View style={styles.btn}>
        <Text style={{fontSize:scale(17), fontWeight:'bold', color:'white'}}>Get Started</Text>
      </View>
      </TouchableOpacity>
          
        </View>



        
      <View style={{flexDirection:'row', alignItems:'center',  justifyContent:'center', marginTop:scale(40), gap:scale(10)}}>

<Text style={{ color:'white', fontWeight:700, whiteSpace:'nowrap'}}> Already Have an Account ?</Text>

<TouchableOpacity onPress={()=>navigation.navigate('Login')}> 
  <Text style={{color:'#f17a28', fontSize:scale(15),  fontWeight:700}}>Sign In </Text>  
  
  </TouchableOpacity> 

  </View>
        
        </ImageBackground>

   


    // </View>
 

    // "#87CEEB"




    
      
    )





}


export default GetStarted


const styles = StyleSheet.create({

        btn:{
        height:scale(45),
        width:scale(270),
        backgroundColor:'#f17a28',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        elevation:30
        

    },


    
    next:{
        height:scale(20),

        width:scale(55),
        backgroundColor:'#f17a28',
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center'

    },

    container:{
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
     

    }

    
})
