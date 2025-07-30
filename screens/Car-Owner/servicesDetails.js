
import { React, useRef, useMemo, useCallback, useState, useEffect } from 'react'

import { useNavigation } from '@react-navigation/native';

import { StatusBar } from 'expo-status-bar';

import { View, Alert, Platform, Button, BackHandler, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"

import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon1 from 'react-native-vector-icons/Octicons'


import { useSelector, useDispatch } from 'react-redux';


import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";
import { scale, verticalScale, } from 'react-native-size-matters'



import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";




const ServicesDetails = () => {
  const navigation = useNavigation()
  const dispatch = useDispatch()

  const internetState = useNetInfo();


  const [value, onChangeText] = useState('');










  return (


    <View style={styles.container}>
      <StatusBar style="dark" />



      <View style={{ height: scale(100) }}>

        <View style={{flexDirection:'row', marginTop: scale(45), justifyContent:'space-between',  paddingHorizontal: scale(20), alignItems:'center'}}>
              <TouchableOpacity activeOpacity={0.7}>
                                    <Icon2 name="arrow-back" size={scale(25)} style={{ color:'black',  }} onPress={() => navigation.navigate('Services')} />
                
                                </TouchableOpacity>


                               <View  style={{position: "absolute", left:0, right:0, top:scale(5), bottom:0, margin:'auto', alignItems:'center'}}>
                                <Text style={{fontWeight:600, fontSize:scale(13), alignItems:'center', textAlign:'center'}} >Service Details</Text>


                               </View>

                           
                               

        </View>

          

      

      </View>









      <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>






              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(20), marginTop: scale(5) }}>

                <View>
                  <Text style={{ fontWeight: 800, fontSize: scale(12) }}>Scheduled</Text>
                  <Text style={{ paddingVertical: scale(2), fontSize: scale(9) }}>14/12/2024</Text>
                </View>

                <View style={{ backgroundColor: 'green', width: scale(85), height: scale(25), borderRadius: 5, justifyContent: 'center', alignItems: 'center' }} >
                  <Text style={{ color: 'white', fontSize: scale(11) }}>Completed</Text>
                </View>


              </View>

              <View style={{ borderWidth: 0.3, marginTop: scale(10), width: scale(330), marginLeft: scale(10), borderColor: 'gray' }}></View>

              <View style={{ marginTop: scale(20), paddingHorizontal: scale(20) }}>
                <Text style={{ fontSize: scale(14), fontWeight: 700 }}>Toyota Camry</Text>
                <Text style={{ fontWeight: 350,  fontSize: scale(10), marginTop: scale(5) }}>Suspension And Steering.  Suspension And Steering. Suspension And Steering.  Suspension And Steering. Suspension And Steering   car for the past 2 days.</Text>

              </View>


              <View style={{ borderWidth: 0.3, marginTop: scale(20), width: scale(330), marginLeft: scale(10), borderColor: 'gray' }}></View>


              <View style={{ marginTop: scale(20), paddingHorizontal: scale(20) }}>



                <View style={{ flexDirection: 'row', alignItems:'center', justifyContent: 'space-between' }} >

                  <Image source={require('../../images/image2.png')} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />

                  <Text style={{  fontWeight: 800,  }}>Rex Car Repairs</Text>

                  <TouchableOpacity activeOpacity={0.6}>

                    <Text style={{ fontWeight: 900, fontSize: scale(10),  fontSize: scale(12), color: "#f17a28", marginRight: scale(10) }}> View Profile</Text>
                  </TouchableOpacity>

                </View>








                <View style={{  marginTop: scale(5), gap: scale(15), flexDirection: 'row', justifyContent:'center', alignItems:'center' }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                </View>



              </View>




              <View style={{ borderWidth: 0.3, marginTop: scale(20), width: scale(330), marginLeft: scale(10), borderColor: 'gray' }}></View>

              <View style={{ paddingHorizontal: scale(20), marginTop: scale(10) }}>

             
                              <View >
                                         <Text style={{ paddingHorizontal: scale(5), fontWeight: 400, fontSize: scale(10), marginTop: scale(5) }}>Write a review</Text>
             
                                         <SafeAreaView style={{ marginTop: scale(5), borderBottomColor: '#000', borderColor: 'gray', width: scale(300), borderRadius: 15, height: scale(80), borderWidth: 1, }}>
             
                                             <TextInput
                                                 editable
                                                 multiline
                                                 numberOfLines={4}
                                                 maxLength={100}
                                                 onChangeText={text => onChangeText(text)}
                                                 value={value}
                                                 style={{ padding: scale(13), borderColor: 'gray' }}
                                                 placeholder='Describe your car issue.....'
                                             />
                                         </SafeAreaView>
             
             
                                     </View>







                <View style={{paddingHorizontal:scale(10), marginTop: scale(20)}}>

               

                <Text style={{ fontWeight: 500,  }}>Score</Text>

                <View style={{ flexDirection: 'row', gap:scale(10), paddingVertical: scale(5) }}>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>


                </View>

                 </View>



                <View style={{textAlign:'center', justifyContent:'center', alignItems:'center'}}>

                      <TouchableOpacity activeOpacity={0.7} >
                  <View style={styles.btn3}>
                    <Text style={{ color: 'white', fontSize:scale(13), fontWeight: 600 }}>Submit</Text>
                  </View>
                </TouchableOpacity>

                </View>
              





              </View>













      </ScrollView>
































    </View>

  )
}






const styles = StyleSheet.create({



  textInput: {
    paddingHorizontal: scale(10),
    borderWidth: 0.3,
    height: scale(60),
    borderColor: 'gray',


  },



  btn3: {
    height: scale(45),
    width: scale(270),
    backgroundColor: '#f17a28',
    marginTop: scale(50),
    borderColor: '#f17a28',
    borderWidth: 1,
    borderRadius: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom:scale(20)
    // elevation:5


  },








  btn2: {
    height: scale(35),
    width: scale(270),
    backgroundColor: 'transparent',
    marginTop: scale(7),
    borderColor: '#f17a28',
    borderWidth: 1,
    borderRadius: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    // elevation:5


  },



  btn: {
    height: scale(25),
    width: scale(80),
    backgroundColor: 'black',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',



  },



  active: {
    fontSize: scale(14),
    fontWeight: 600,
    borderBottomWidth: scale(2),
    paddingBottom: scale(3),
    borderBottomColor: 'black',
    color: 'white'

  },


  notActive: {
    fontSize: scale(14),
    fontWeight: 600,
    color: 'gray'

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


export default ServicesDetails