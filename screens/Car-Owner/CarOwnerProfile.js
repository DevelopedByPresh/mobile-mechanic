

import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Image, TouchableWithoutFeedback, Pressable, Platform, Alert, Modal, ActivityIndicator, Text, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet, ImageBackground } from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome5'
import Icon5 from 'react-native-vector-icons/Octicons'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { MoreOrLess } from "@rntext/more-or-less";

import placeholderImage from "../../images/pw1.jpg"


import AsyncStorage from '@react-native-async-storage/async-storage';

import { StatusBar } from 'expo-status-bar';


import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'











const CarOwnerProfile = () => {

  const navigation = useNavigation();
  const internetState = useNetInfo();

  const loggedInUser = AsyncStorage.getItem('role')

  const image = 'https://plus.unsplash.com/premium_photo-1664392543043-91b0c3686c7b?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fGJsYWNrJTIwYnVpbGRpbmdzfGVufDB8fDB8fHww'





 const Logout = () => {

    Alert.alert(
      "Alert",
      "Are you sure you want to Log out?",
      [
        {
          text: "Cancel",

          style: "cancel" // Optional style: cancel, default, destructive
        },
        { text: "Logout", onPress: () => navigation.navigate('Login') }
      ],
      { cancelable: false }
    );

  }












  return (







    <View style={{ flex: 1, }}  >
      <StatusBar style='light' />



    <ImageBackground source={{uri:image}} style={{ height:scale(230)}}>


      
        
      <View style={{position:'absolute', top:scale(40), left:scale(20)}}>
         <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('CarOwnerDashbaord')}>
                <Icon2 name="arrow-back" size={scale(30)} style={{color:'white'}}  />
          </TouchableOpacity>

      </View>


        <View style={{ backgroundColor: 'white', position:'absolute', top:scale(200),  left:scale(20), justifyContent: 'center', alignItems: 'center', borderWidth: 1, width: scale(50), height: scale(50), borderRadius: 50, borderColor: 'black' }}>
                    <Image source={placeholderImage} style={styles.placeholderImage} />
      
                  </View>
         




        






    </ImageBackground>



    <View style={{justifyContent:'flex-end', flexDirection:'row', paddingHorizontal:scale(20), marginTop:scale(10)}}>

        
                         <TouchableOpacity activeOpacity={0.6}  onPress={()=>navigation.navigate('CarOwnerEditProfile')}>
                           <View style={styles.btn}>
                             <Text style={{ color: '#f17a28' }}>Edit Profile</Text>
                           </View>
                         </TouchableOpacity>
    </View>



    <View style={{ marginTop:scale(20), paddingHorizontal:scale(20)}}>
        <Text style={{fontWeight:900, fontSize:scale(12)}}>Mike Chadwick Posner</Text> 

        <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(10)}}>
            <Icon name='email' size={scale(13)}/>
            <Text style={{fontSize:scale(11)}}>mikeposnerchadwick@gmail.com</Text>
        </View>



         <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(10)}}>
            <Icon2 name='home-repair-service' size={scale(13)}/>
            <Text style={{fontSize:scale(11), fontWeight:500}}>Car Owner</Text>
        </View>



          <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(10)}}>
            <Icon2 name='phone' size={scale(13)}/>
            <Text style={{fontSize:scale(11), fontWeight:500}}>08107724784</Text>
        </View>


        <View  style={{marginTop:scale(10), flexDirection:'row', gap:scale(30)}}>

            
         <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(10)}}>
              <Icon2 name="person" size={scale(13)}/>
            <Text style={{fontSize:scale(11), fontWeight:500}}>Male</Text>
        </View>


        
         <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(5)}}>
            <Icon2 name='location-pin' size={scale(13)}/>
            <Text style={{fontSize:scale(10), fontWeight:500}}>10 Awolowo street, Iyana Ipaja Lagos, Nigeria</Text>
        </View>

        </View>



        <View style={{marginTop:scale(20)}}>

              <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(10)}}>
            <Icon4 name='car-side' size={scale(13)}/>
            <Text style={{fontSize:scale(10), fontWeight:500}}>Toyota Camry, 2011 (SUV)</Text>
        </View>




            <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(10)}}>
            <Icon4 name='car-side' size={scale(13)}/>
            <Text style={{fontSize:scale(10), fontWeight:500}}>Honda Accord, 2011 (SUV)</Text>
        </View>





    <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(10)}}>
            <Icon4 name='car-side' size={scale(13)}/>
            <Text style={{fontSize:scale(10), fontWeight:500}}>MLS330 C-Model, 2017 (SUV)</Text>
        </View>





    <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(10)}}>
            <Icon4 name='car-side' size={scale(13)}/>
            <Text style={{fontSize:scale(10), fontWeight:500}}>Toyota Camry, 2011 (SUV)</Text>
        </View>




    <View style={{flexDirection:'row', alignItems:'center', marginTop:scale(15), gap:scale(10)}}>
            <Icon4 name='car-side' size={scale(13)}/>
            <Text style={{fontSize:scale(10), fontWeight:500}}>Lexus 350, 2013 (SEDAN)</Text>
        </View>


        </View>




        <View>
            
            
                      <TouchableOpacity activeOpacity={0.5} onPress={Logout}>
                        <View style={{ marginTop: scale(70), flexDirection: 'row', alignItems: 'center', gap: scale(10) }} >
                          <Icon3 name="logout" size={15} color='black'  />
                          <Text style={{ fontWeight: 600, fontSize: scale(13), color: 'black' }} >Logout</Text>
                        </View>
                      </TouchableOpacity>
        </View>










    </View>

      
       









        































   



    </View>












  )
}







const styles = StyleSheet.create({


    

  btn: {
    height: scale(30),
    width: scale(100),
    backgroundColor: 'transparent',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#f17a28',
    borderWidth: 1,



  },



    
  placeholderImage: {
    width: scale(50),
    height: scale(50),
    borderRadius:50
  },








});


export default CarOwnerProfile