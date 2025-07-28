
import {act, React, useState, useEffect} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Text, Alert,   Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";


 import {  Platform } from 'react-native';
 import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { StatusBar } from 'expo-status-bar';


import * as Location from 'expo-location';

import Icon2 from 'react-native-vector-icons/MaterialIcons'




const SelectUser = ()=>{
        const navigation = useNavigation()
         const internetState  = useNetInfo();
        const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
    

        const [location, setLocation] = useState({})


        AsyncStorage.setItem('lat', JSON.stringify(location?.coords?.latitude))
        AsyncStorage.setItem('long', JSON.stringify(location?.coords?.longitude))


    
        
   async function RequestPermissionCarOwner() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
    
      navigation.navigate('CarOwnerProfileStep1')

     let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
      
      return true;
    } else {
      Alert.alert(
                  "Location permission denied!",
                  "This app requires Location  permission.",
                  [{ text: "Okay" }
                    
                  ]
                );
      return false;
    }
  }









  // const RequestAndroidPermissionCarOwner = async () => {

    
    
  //   const { status } = await Location.requestForegroundPermissionsAsync();
  
 
  //   if (status !== 'granted') {
  //     Alert.alert(
  //       "Location permission denied!",
  //       "This app requires Location  permission.",
  //       [{ text: "Okay" }
          
  //       ]
  //     );
   
  //     return;
  //   }
  //    let location = await Location.getCurrentPositionAsync({});
  //     setLocation(location);
  //   navigation.navigate('CreateProfile')
  //   return true;
  // };





        
   async function RequestPermissionMechanic() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
      navigation.navigate('MechanicProfileStep1')

     let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
      
      return true;
    } else {
      Alert.alert(
                  "Location permission denied!",
                  "This app requires Location  permission.",
                  [{ text: "Okay" }
                    
                  ]
                );
      return false;
    }
  }









  // const RequestAndroidPermissionMechanic = async () => {

    
    
  //   const { status } = await Location.requestForegroundPermissionsAsync();
  
 
  //   if (status !== 'granted') {
  //     Alert.alert(
  //       "Location permission denied!",
  //       "This app requires Location  permission.",
  //       [{ text: "Okay" }
          
  //       ]
  //     );
   
  //     return;
  //   }
  //    let location = await Location.getCurrentPositionAsync({});
  //     setLocation(location);
  //   navigation.navigate('CreateProfile')
  //   return true;
  // };




     





    const CarOwnerButton = async ()=>{
     
        RequestPermissionCarOwner();
                
        }


    

        const MechanicButton =  async  ()=>{
        RequestPermissionMechanic();
              
        }

        

 








    return(
        <View style={styles.container}>
                 <StatusBar style="dark" />


                  
                 <View  style={{marginTop:scale(15)}} >
                     <TouchableOpacity activeOpacity={0.7}>
                                 <Icon2 name="arrow-back" size={scale(25)} style={{paddingHorizontal:scale(20), }} onPress={()=>navigation.navigate('Login')}/>
                 
                 
                                      </TouchableOpacity>
                 
                 </View>

                 <View style={{display:'flex', marginTop:scale(90), justifyContent:'center', alignItems:'center', width: screenWidth-40, alignSelf:'center'}}>
                  <Image source={require('../images/logo2.png')} style={{width:scale(50), height:scale(50), resizeMode:'contain' }}/>
                 <Text style={{fontWeight:'bold', fontSize:scale(16), marginTop:scale(25)}}>Welcome Onboard!</Text>
                 </View>

                
                <View style={{display:'flex', justifyContent:'center', alignItems:'center', width: screenWidth-40, alignSelf:'center'}}>
                 <Text style={{fontWeight:scale(300), fontSize:scale(12), marginTop:scale(30)}}> Choose <Text style={{fontWeight:'bold', fontSize:scale(12)}}> "Car Owner"</Text>  to find Reliable Mechanics  </Text>
                 <Text style={{fontWeight:scale(300), fontSize:scale(12),}}> or  <Text style={{fontWeight:'bold', fontSize:scale(12)}}>"Mechanic"</Text>  to connect with new customers   </Text>
                 <Text style={{fontWeight:scale(200), fontSize:scale(12),}}>  and showcase your expertise.  </Text>
                 </View>
                 
            
     



<View style={{display:'flex', justifyContent:'center', alignItems:'center', width: screenWidth-40, alignSelf:'center'}}>




        <TouchableOpacity activeOpacity={0.7}  onPress={CarOwnerButton}>
            <View style={styles.btn2}>
                <Text style={ styles.textColor2}>I'm a Car Owner</Text>
              </View>
              </TouchableOpacity>



              <TouchableOpacity activeOpacity={0.7}  onPress={MechanicButton}>
              <View style={ styles.btn}>
                <Text style={ styles.textColor1}>I'm a Mechanic</Text>
              </View>
              </TouchableOpacity>

              </View>

           

              
      </View>
    )
}



export default SelectUser



const styles = StyleSheet.create({

    textColor1:{
        fontSize:scale(15),
        fontWeight:700,
         color:'#f17a28'


    },

    textColor2:{
        fontSize:scale(15),
        fontWeight:700,
         color:'white'



    },


    
    btn:{
        height:scale(50),
        width:scale(270),
        backgroundColor:'transparent',
        marginTop:scale(40),
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        borderColor:'#f17a28',
        borderWidth:1,
    
        

    },


    btn2:{
        height:scale(50),

        width:scale(270),
        backgroundColor:'#f17a28',
        marginTop:scale(40),
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center'
        

    },



  
    
 container: {
    flex: 1,
   // backgroundColor: '#fff',
    marginTop:scale(30),
   // alignItems:'center'
  },




})