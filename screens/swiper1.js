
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


const Swiper1 = ()=>{

    
    const internetState  = useNetInfo();

    const navigation = useNavigation()

    const [hasLaunchedApp, sethasLaunchedApp] = useState(false)

  
    
  











    return(


        <ImageBackground source={require('../images/image1.png')} style={{flex:1}}>
              <StatusBar style="light"  />
       <Text style={{  color:'white', paddingHorizontal:scale(20), marginTop:scale(420), fontSize:scale(15), fontWeight:'bold'}}>Find Trusted Mechanics At </Text>
       <Text style={{  color:'white', paddingHorizontal:scale(20), marginTop:scale(2), fontSize:scale(15), fontWeight:'bold'}}>your FingerTips </Text>
        <Text style={{  paddingHorizontal:scale(20), marginTop:scale(20),   color:'white', fontSize:scale(11), fontWeight:500}}>Locate Skilled Mechanics nearby for any repair needed.</Text>  
        <Text style={{  paddingHorizontal:scale(20), marginTop:scale(3),   color:'white', fontSize:scale(11), fontWeight:500}}>Convenience  and Quality. Right when you need it. </Text>  



        <View style={{marginTop:scale(150), paddingHorizontal:scale(35), flexDirection:'row', justifyContent:'space-between'}}>
            <TouchableOpacity activeOpacity={0.3} onPress={()=>navigation.navigate('GetStarted')}>
            <Text style={{color:'white', fontSize:scale(15)}}>Skip</Text>
            </TouchableOpacity>




             <TouchableOpacity activeOpacity={0.3} onPress={()=>navigation.navigate('Swiper2')}>
                <View style={styles.next}>
                      <Icon name="arrow-right-long" color="white" size={scale(15)}/>

                </View>
                
            </TouchableOpacity>

                
        </View>
        
        </ImageBackground>

   


    // </View>
 

    // "#87CEEB"




    
      
    )





}


export default Swiper1


const styles = StyleSheet.create({


    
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
