
import {act, React, useState, useEffect} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Text, Alert,   Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";


 import {  Platform } from 'react-native';
 import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { StatusBar } from 'expo-status-bar';


import * as Location from 'expo-location';




const SelectUser = ()=>{
        const navigation = useNavigation()
         const internetState  = useNetInfo();
        const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
        const [active, setActive] = useState(false)
        const [active2, setActive2] = useState(false)
        const [mounted, setMouted] = useState(true)
        const [user, setUser] = useState('')

        const [location, setLocation] = useState({})


        AsyncStorage.setItem('lat', JSON.stringify(location?.coords?.latitude))
        AsyncStorage.setItem('long', JSON.stringify(location?.coords?.longitude))


  //   AsyncStorage.getItem('lat')
  //   .then((value) => {
  // const lat = JSON.parse(value);
  // console.log(lat, 'lat');
  //  });



   
  //   AsyncStorage.getItem('long')
  //   .then((value) => {
  // const long = JSON.parse(value);
  // console.log(long, 'long');
  //  });




        

      // useEffect(()=>{
      //   RequestAndroidPermission()
      //   RequestIOSPermission()

      // },[])

        AsyncStorage.setItem('user', user)

      




      





        
   async function RequestIOSPermission() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status === 'granted') {
      navigation.navigate('CreateProfile')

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






  // const RequestAndroidPermission = async () => {

  // try {
  //   const granted = await PermissionsAndroid.request(
  //     PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
  //   )
  //   if (granted === PermissionsAndroid.RESULTS.GRANTED) {
  //       navigation.navigate('CreateProfile')
  //      // console.log(granted)
    
  //   } else {
  //     Alert.alert(
  //       "Location permission denied!",
  //       "This app requires Location  permission.",
  //       [{ text: "Okay" }
          
  //       ]
  //     );
  //   }
  // } catch (err) {
  //  // console.warn(err)
  // }
  // }



  const RequestAndroidPermission = async () => {

    
    
    const { status } = await Location.requestForegroundPermissionsAsync();
  
 
    if (status !== 'granted') {
      Alert.alert(
        "Location permission denied!",
        "This app requires Location  permission.",
        [{ text: "Okay" }
          
        ]
      );
   
      return;
    }
     let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    navigation.navigate('CreateProfile')
    return true;
  };



     





    const Activebtn = async ()=>{
            setActive(true)
            setActive2(false)

            setUser('Car-owner')

         


            if (Platform.OS === 'android') {
              RequestAndroidPermission();
                } else if (Platform.OS === 'ios') {
                  RequestIOSPermission();
                }



       
        

        }


    

        const Activebtn2 =  async  ()=>{
            setActive(false)
            setActive2(true)
            setUser('Mechanic')
            

            // if (Platform.OS === 'android') {
            //   RequestAndroidPermission();
            //     } else if (Platform.OS === 'ios') {
            //       RequestIOSPermission();
            //     }

            
          
        }

        

 








    return(
        <View style={styles.container}>
                 <StatusBar style="dark" />

                 <Image source={require('../images/logo2.png')} style={{width:scale(50), height:scale(50), resizeMode:'contain' }}/>
                 <Text style={{fontWeight:'bold', fontSize:scale(16), marginTop:scale(25)}}>Welcome Onboard!</Text>
                
                <View style={{display:'flex', justifyContent:'center', alignItems:'center', width: screenWidth-40, alignSelf:'center'}}>
                 <Text style={{fontWeight:scale(300), fontSize:scale(12), marginTop:scale(30)}}> Choose <Text style={{fontWeight:'bold', fontSize:scale(12)}}> "Car Owner"</Text>  to find Reliable Mechanics  </Text>
                 <Text style={{fontWeight:scale(300), fontSize:scale(12),}}> or  <Text style={{fontWeight:'bold', fontSize:scale(12)}}>"Mechanic"</Text>  to connect with new customers   </Text>
                 <Text style={{fontWeight:scale(200), fontSize:scale(12),}}>  and showcase your expertise.  </Text>
                 </View>
                 
            
     



<View style={{display:'flex', justifyContent:'center', alignItems:'center', width: screenWidth-40, alignSelf:'center'}}>




        <TouchableOpacity activeOpacity={0.7}  onPress={Activebtn}>
            <View style={active ? styles.btn2 : styles.btn}>
                <Text style={active ? styles.textColor2 : styles.textColor1}>I'm a Car Owner</Text>
              </View>
              </TouchableOpacity>



              <TouchableOpacity activeOpacity={0.7}  onPress={Activebtn2}>
              <View style={active2 ? styles.btn2 : styles.btn}>
                <Text style={active2 ? styles.textColor2 : styles.textColor1}>I'm a Mechanic</Text>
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
        borderRadius:10,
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
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center'
        

    },



  
    
 container: {
    flex: 1,
   // backgroundColor: '#fff',
    marginTop:scale(160),
    alignItems:'center'
  },




})