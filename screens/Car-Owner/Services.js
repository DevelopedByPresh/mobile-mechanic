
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



import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";




const Services = () => {
  const navigation = useNavigation()
  const dispatch = useDispatch()

  const internetState = useNetInfo();
  const sheetRef = useRef(null);



  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)
  const [value, onChangeText] = useState('');

  const [ActiveClicked, setActiveClicked] = useState(false)
  const [HistoryClicked, setHistoryClicked] = useState(false)
  const [option, setOption] = useState('active')
  const [show, setShow] = useState(false)

  const ActivePart = () => {
    setOption('active')
    setActiveClicked(true)
    setHistoryClicked(false)

  }

  const Details = ()=>{
    navigation.navigate('ServicesDetails')
  }



  const HistoryPart = () => {
    setOption('history')
    setHistoryClicked(true)
    setActiveClicked(false)

  }

















  return (


    <View style={styles.container}>
      <StatusBar style="light" />




      <View style={{ backgroundColor: '#f17a28', height: scale(135) }}>

          <TouchableOpacity activeOpacity={0.7}>
                            <Icon2 name="arrow-back" size={scale(25)} style={{ paddingHorizontal: scale(20), color:'white', marginTop: scale(40) }} onPress={() => navigation.navigate('CarOwnerDashboard')} />
        
                        </TouchableOpacity>
        

        <View style={{ display: 'flex', justifyContent: 'space-between', flexDirection: 'row', paddingHorizontal: scale(20), alignItems: 'center', marginTop: scale(10) }}>
          <Text style={{ color: 'white', fontSize: scale(14), fontWeight: 'bold', }}> Services</Text>
          <Text>  <Icon name="briefcase-edit" size={scale(18)} color="white" /></Text>
        </View>

        {show ? "" :

          <View style={{ zIndex: 999, flexDirection: 'row', justifyContent: 'space-between', marginTop: scale(22), paddingHorizontal:scale(20) }}>
            <Text style={option === 'active' ? styles.active : styles.notActive} onPress={ActivePart}>Active Services </Text>
            <Text style={option === 'history' ? styles.active : styles.notActive} onPress={HistoryPart}>Service History </Text>



          </View>}

      </View>









      <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>


        {option === 'active' &&


          <View  >





            <View style={{ backgroundColor: 'white', borderRadius: 10, borderColor: '#f17a28', borderWidth: 0.2, height: scale(170), elevation: 5 }}>

              <View style={{ height: scale(40), paddingHorizontal: scale(10), borderRadius: 6, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFD8B2' }}>


                <View style={{ flexDirection: 'row', gap: scale(10), alignItems: 'center' }}>
                  <Text>09/12/2024</Text>
                  <Text><Icon1 name="dot-fill" color="#f17a28" /></Text>
                  <Text style={{ fontWeight: 600 }}>Scheduled</Text>

                </View>








                <View style={styles.btn}>
                  <View style={{flexDirection:'row', alignItems:'center', gap:scale(10)}}>
                    <Icon1 name="dot-fill" style={{color:'white'}} />
                  <Text style={{ fontSize: scale(9), fontWeight: 400, color: 'white' }}>Active</Text>


                  </View>
                </View>







              </View>








              <View style={{ paddingHorizontal: scale(10), paddingVertical: scale(5) }}>
                   

                   <View style={{flexDirection:'row', alignItems:'center',  justifyContent:'space-between'}}> 

                  
                <View style={{ flexDirection: 'row', gap: scale(10) }}>

                  <Image source={require('../../images/image1.png')} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />

                  <Text style={{ paddingVertical: scale(5), fontWeight: 600, }}>Jay Autos</Text>

                  

                </View>

                 <Text style={{ fontWeight: 600,  fontSize: scale(10), fontSize: scale(12), paddingHorizontal:scale(20), color: "#f17a28",  }}>Profile</Text>

                 </View>





                <View style={{ marginLeft:scale(10),  marginTop: scale(-5), justifyContent: 'center', gap:scale(20), flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>18/12/2024  11:00am</Text>
                </View>

              </View>




              <View style={{ marginTop: scale(10), paddingHorizontal: scale(20), alignItems:'center', justifyContent:'space-between', flexDirection:'row' }}>


                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Toyota Camry</Text>

                    <Text style={{ paddingVertical: scale(5), fontSize: scale(9) }}>Air Conditioning and Heating</Text>
                  </View>


               

                </View>






               <View style={{alignItems:'center', textAlign:'center', justifyContent:'center'}}>
                <TouchableOpacity activeOpacity={0.7} onPress={Details}>
                  <View style={styles.btn2}>
                    <Text style={{ fontSize: scale(13), fontWeight: 600, color: '#f17a28' }}>View Info</Text>
                  </View>
                </TouchableOpacity>
                  </View>
              </View>










            </View>







               <View style={{ marginTop:scale(15), backgroundColor: 'white', borderRadius: 10, borderColor: '#f17a28', borderWidth: 0.2, height: scale(170), elevation: 5 }}>

              <View style={{ height: scale(40), paddingHorizontal: scale(10), borderRadius: 6, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFD8B2' }}>


                <View style={{ flexDirection: 'row', gap: scale(10), alignItems: 'center' }}>
                  <Text>09/12/2024</Text>
                  <Text><Icon1 name="dot-fill" color="#f17a28" /></Text>
                  <Text style={{ fontWeight: 600 }}>Instant</Text>

                </View>








                <View style={styles.btn}>
                  <View style={{flexDirection:'row', alignItems:'center', gap:scale(10)}}>
                    <Icon1 name="dot-fill" style={{color:'white'}} />
                  <Text style={{ fontSize: scale(9), fontWeight: 400, color: 'white' }}>Active</Text>


                  </View>
                </View>







              </View>








              <View style={{ paddingHorizontal: scale(10), paddingVertical: scale(5) }}>
                   

                   <View style={{flexDirection:'row', alignItems:'center',  justifyContent:'space-between'}}> 

                  
                <View style={{ flexDirection: 'row', gap: scale(10) }}>

                  <Image source={require('../../images/image1.png')} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />

                  <Text style={{ paddingVertical: scale(5), fontWeight: 600, }}>Jay Autos</Text>

                  

                </View>

                 <Text style={{ fontWeight: 600,  fontSize: scale(10), fontSize: scale(12), paddingHorizontal:scale(20), color: "#f17a28",  }}>Profile</Text>

                 </View>





                <View style={{ marginLeft:scale(10),  marginTop: scale(-5), justifyContent: 'center', gap:scale(20), flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>18/12/2024  11:00am</Text>
                </View>

              </View>




              <View style={{ marginTop: scale(10), paddingHorizontal: scale(20), alignItems:'center', justifyContent:'space-between', flexDirection:'row' }}>


                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Toyota Camry</Text>

                    <Text style={{ paddingVertical: scale(5), fontSize: scale(9) }}>Air Conditioning and Heating</Text>
                  </View>


               

                </View>






               <View style={{alignItems:'center', textAlign:'center', justifyContent:'center'}}>
                <TouchableOpacity activeOpacity={0.7}  onPress={Details}>
                  <View style={styles.btn2}>
                    <Text style={{ fontSize: scale(13), fontWeight: 600, color: '#f17a28' }}>View Info</Text>
                  </View>
                </TouchableOpacity>
                  </View>
              </View>










            </View>







               <View style={{ marginTop:scale(15), backgroundColor: 'white', borderRadius: 10, borderColor: '#f17a28', borderWidth: 0.2, height: scale(170), elevation: 5 }}>

              <View style={{ height: scale(40), paddingHorizontal: scale(10), borderRadius: 6, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFD8B2' }}>


                <View style={{ flexDirection: 'row', gap: scale(10), alignItems: 'center' }}>
                  <Text>09/12/2024</Text>
                  <Text><Icon1 name="dot-fill" color="#f17a28" /></Text>
                  <Text style={{ fontWeight: 600 }}>Scheduled</Text>

                </View>








                <View style={styles.btn}>
                  <View style={{flexDirection:'row', alignItems:'center', gap:scale(10)}}>
                    <Icon1 name="dot-fill" style={{color:'white'}} />
                  <Text style={{ fontSize: scale(9), fontWeight: 400, color: 'white' }}>Active</Text>


                  </View>
                </View>







              </View>








              <View style={{ paddingHorizontal: scale(10), paddingVertical: scale(5) }}>
                   

                   <View style={{flexDirection:'row', alignItems:'center',  justifyContent:'space-between'}}> 

                  
                <View style={{ flexDirection: 'row', gap: scale(10) }}>

                  <Image source={require('../../images/image1.png')} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />

                  <Text style={{ paddingVertical: scale(5), fontWeight: 600, }}>Jay Autos</Text>

                  

                </View>

                 <Text style={{ fontWeight: 600,  fontSize: scale(10), fontSize: scale(12), paddingHorizontal:scale(20), color: "#f17a28",  }}>Profile</Text>

                 </View>





                <View style={{ marginLeft:scale(10),  marginTop: scale(-5), justifyContent: 'center', gap:scale(20), flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>18/12/2024  11:00am</Text>
                </View>

              </View>




              <View style={{ marginTop: scale(10), paddingHorizontal: scale(20), alignItems:'center', justifyContent:'space-between', flexDirection:'row' }}>


                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Toyota Camry</Text>

                    <Text style={{ paddingVertical: scale(5), fontSize: scale(9) }}>Air Conditioning and Heating</Text>
                  </View>


               

                </View>






               <View style={{alignItems:'center', textAlign:'center', justifyContent:'center'}}>
                <TouchableOpacity activeOpacity={0.7}  onPress={Details}>
                  <View style={styles.btn2}>
                    <Text style={{ fontSize: scale(13), fontWeight: 600, color: '#f17a28' }}>View Info</Text>
                  </View>
                </TouchableOpacity>
                  </View>
              </View>










            </View>
















            
               <View style={{ marginTop:scale(15), marginBottom:scale(20), backgroundColor: 'white', borderRadius: 10, borderColor: '#f17a28', borderWidth: 0.2, height: scale(170), elevation: 5 }}>

              <View style={{ height: scale(40), paddingHorizontal: scale(10), borderRadius: 6, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFD8B2' }}>


                <View style={{ flexDirection: 'row', gap: scale(10), alignItems: 'center' }}>
                  <Text>09/12/2024</Text>
                  <Text><Icon1 name="dot-fill" color="#f17a28" /></Text>
                  <Text style={{ fontWeight: 600 }}>Instant</Text>

                </View>








                <View style={styles.btn}>
                  <View style={{flexDirection:'row', alignItems:'center', gap:scale(10)}}>
                    <Icon1 name="dot-fill" style={{color:'white'}} />
                  <Text style={{ fontSize: scale(9), fontWeight: 400, color: 'white' }}>Active</Text>


                  </View>
                </View>







              </View>








              <View style={{ paddingHorizontal: scale(10), paddingVertical: scale(5) }}>
                   

                   <View style={{flexDirection:'row', alignItems:'center',  justifyContent:'space-between'}}> 

                  
                <View style={{ flexDirection: 'row', gap: scale(10) }}>

                  <Image source={require('../../images/image1.png')} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />

                  <Text style={{ paddingVertical: scale(5), fontWeight: 600, }}>Jay Autos</Text>

                  

                </View>

                 <Text style={{ fontWeight: 600,  fontSize: scale(10), fontSize: scale(12), paddingHorizontal:scale(20), color: "#f17a28",  }}>Profile</Text>

                 </View>





                <View style={{ marginLeft:scale(10),  marginTop: scale(-5), justifyContent: 'center', gap:scale(20), flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>18/12/2024  11:00am</Text>
                </View>

              </View>




              <View style={{ marginTop: scale(10), paddingHorizontal: scale(20), alignItems:'center', justifyContent:'space-between', flexDirection:'row' }}>


                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ fontWeight: 600, fontSize: scale(10) }}>Toyota Camry</Text>

                    <Text style={{ paddingVertical: scale(5), fontSize: scale(9) }}>Air Conditioning and Heating</Text>
                  </View>


               

                </View>






               <View style={{alignItems:'center', textAlign:'center', justifyContent:'center'}}>
                <TouchableOpacity activeOpacity={0.7}  onPress={Details}>
                  <View style={styles.btn2}>
                    <Text style={{ fontSize: scale(13), fontWeight: 600, color: '#f17a28' }}>View Info</Text>
                  </View>
                </TouchableOpacity>
                  </View>
              </View>










            </View>












          </View>






        }














        {option === 'history' &&


          <View >


            <View style={{ backgroundColor: 'white', borderRadius: 10, borderColor: '#f17a28', borderWidth: 0.2, height: scale(160), elevation: 5 }}>

              <View style={{ height: scale(40), paddingHorizontal: scale(10), borderRadius: 6, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFD8B2' }}>


                <View style={{ flexDirection: 'row', gap: scale(10), alignItems: 'center' }}>
                  <Text>09/12/2024</Text>
                  <Text><Icon1 name="dot-fill" color="#f17a28" /></Text>
                  <Text style={{ fontWeight: 600 }}>Scheduled</Text>

                </View>








                <View style={{ height: scale(25), width: scale(80), backgroundColor: 'green', borderRadius: 10, justifyContent: 'center', alignItems: 'center', }}>
                  <Text style={{ fontSize: scale(9), fontWeight: 400, color: 'white' }}>Completed</Text>
                </View>







              </View>








              <View style={{ paddingHorizontal: scale(10), paddingVertical: scale(5) }}>

                <View style={{ flexDirection: 'row', gap: scale(10) }}>

                  <Image source={require('../../images/image1.png')} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />

                  <Text style={{ paddingVertical: scale(5), fontWeight: 600, }}>Jay Autos</Text>

                </View>





                <View style={{ marginLeft: scale(35), marginTop: scale(-15), gap: scale(55), justifyContent: 'center', flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10), fontSize: scale(12), color: "#f17a28" }}>Profile</Text>
                </View>

              </View>




              <View style={{ marginTop: scale(10), flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal: scale(20) }}>

              <View>
                  <Text style={{ fontWeight: 600, fontSize:scale(10) }}>Toyota Camry</Text>

                <Text style={{ paddingVertical: scale(5), fontSize: scale(9) }}>Air Conditioning and Heating</Text>


              </View>

              

                  <View style={{alignItems:'center', textAlign:'center', justifyContent:'center'}}>
                <TouchableOpacity activeOpacity={0.7}  onPress={Details}>
                  <View style={styles.btn2}>
                    <Text style={{ fontSize: scale(13), fontWeight: 600, color: '#f17a28' }}>View Info</Text>
                  </View>
                </TouchableOpacity>
                  </View>
              </View>










            </View>





 
            <View style={{ marginTop:scale(15), backgroundColor: 'white', borderRadius: 10, borderColor: '#f17a28', borderWidth: 0.2, height: scale(160), elevation: 5 }}>

              <View style={{ height: scale(40), paddingHorizontal: scale(10), borderRadius: 6, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFD8B2' }}>


                <View style={{ flexDirection: 'row', gap: scale(10), alignItems: 'center' }}>
                  <Text>09/12/2024</Text>
                  <Text><Icon1 name="dot-fill" color="#f17a28" /></Text>
                  <Text style={{ fontWeight: 600 }}>Scheduled</Text>

                </View>








                <View style={{ height: scale(25), width: scale(80), backgroundColor: 'green', borderRadius: 10, justifyContent: 'center', alignItems: 'center', }}>
                  <Text style={{ fontSize: scale(9), fontWeight: 400, color: 'white' }}>Completed</Text>
                </View>







              </View>








              <View style={{ paddingHorizontal: scale(10), paddingVertical: scale(5) }}>

                <View style={{ flexDirection: 'row', gap: scale(10) }}>

                  <Image source={require('../../images/image1.png')} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />

                  <Text style={{ paddingVertical: scale(5), fontWeight: 600, }}>Jay Autos</Text>

                </View>





                <View style={{ marginLeft: scale(35), marginTop: scale(-15), gap: scale(55), justifyContent: 'center', flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10), fontSize: scale(12), color: "#f17a28" }}>Profile</Text>
                </View>

              </View>




              <View style={{ marginTop: scale(10), flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal: scale(20) }}>

              <View>
                  <Text style={{ fontWeight: 600, fontSize:scale(10) }}>Toyota Camry</Text>

                <Text style={{ paddingVertical: scale(5), fontSize: scale(9) }}>Air Conditioning and Heating</Text>


              </View>

              

                  <View style={{alignItems:'center', textAlign:'center', justifyContent:'center'}}>
                <TouchableOpacity activeOpacity={0.7} onPress={Details}>
                  <View style={styles.btn2}>
                    <Text style={{ fontSize: scale(13), fontWeight: 600, color: '#f17a28' }}>View Info</Text>
                  </View>
                </TouchableOpacity>
                  </View>
              </View>










            </View>





            <View style={{ marginTop:scale(15), backgroundColor: 'white', borderRadius: 10, borderColor: '#f17a28', borderWidth: 0.2, height: scale(160), elevation: 5 }}>

              <View style={{ height: scale(40), paddingHorizontal: scale(10), borderRadius: 6, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFD8B2' }}>


                <View style={{ flexDirection: 'row', gap: scale(10), alignItems: 'center' }}>
                  <Text>09/12/2024</Text>
                  <Text><Icon1 name="dot-fill" color="#f17a28" /></Text>
                  <Text style={{ fontWeight: 600 }}>Scheduled</Text>

                </View>








                <View style={{ height: scale(25), width: scale(80), backgroundColor: 'green', borderRadius: 10, justifyContent: 'center', alignItems: 'center', }}>
                  <Text style={{ fontSize: scale(9), fontWeight: 400, color: 'white' }}>Completed</Text>
                </View>







              </View>








              <View style={{ paddingHorizontal: scale(10), paddingVertical: scale(5) }}>

                <View style={{ flexDirection: 'row', gap: scale(10) }}>

                  <Image source={require('../../images/image1.png')} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />

                  <Text style={{ paddingVertical: scale(5), fontWeight: 600, }}>Jay Autos</Text>

                </View>





                <View style={{ marginLeft: scale(35), marginTop: scale(-15), gap: scale(55), justifyContent: 'center', flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10), fontSize: scale(12), color: "#f17a28" }}>Profile</Text>
                </View>

              </View>




              <View style={{ marginTop: scale(10), flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal: scale(20) }}>

              <View>
                  <Text style={{ fontWeight: 600,fontSize:scale(10) }}>Toyota Camry</Text>

                <Text style={{ paddingVertical: scale(5), fontSize: scale(9) }}>Air Conditioning and Heating</Text>


              </View>

              

                  <View style={{alignItems:'center', textAlign:'center', justifyContent:'center'}}>
                <TouchableOpacity activeOpacity={0.7}  onPress={Details}>
                  <View style={styles.btn2}>
                    <Text style={{ fontSize: scale(13), fontWeight: 600, color: '#f17a28' }}>View Info</Text>
                  </View>
                </TouchableOpacity>
                  </View>
              </View>










            </View>









            <View style={{ marginTop:scale(15), marginBottom:scale(20), backgroundColor: 'white', borderRadius: 10, borderColor: '#f17a28', borderWidth: 0.2, height: scale(160), elevation: 5 }}>

              <View style={{ height: scale(40), paddingHorizontal: scale(10), borderRadius: 6, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFD8B2' }}>


                <View style={{ flexDirection: 'row', gap: scale(10), alignItems: 'center' }}>
                  <Text>09/12/2024</Text>
                  <Text><Icon1 name="dot-fill" color="#f17a28" /></Text>
                  <Text style={{ fontWeight: 600 }}>Scheduled</Text>

                </View>








                <View style={{ height: scale(25), width: scale(80), backgroundColor: 'green', borderRadius: 10, justifyContent: 'center', alignItems: 'center', }}>
                  <Text style={{ fontSize: scale(9), fontWeight: 400, color: 'white' }}>Completed</Text>
                </View>







              </View>








              <View style={{ paddingHorizontal: scale(10), paddingVertical: scale(5) }}>

                <View style={{ flexDirection: 'row', gap: scale(10) }}>

                  <Image source={require('../../images/image1.png')} style={{ width: scale(50), height: scale(50), borderRadius: 50 }} />

                  <Text style={{ paddingVertical: scale(5), fontWeight: 600, }}>Jay Autos</Text>

                </View>





                <View style={{ marginLeft: scale(35), marginTop: scale(-15), gap: scale(55), justifyContent: 'center', flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10), fontSize: scale(12), color: "#f17a28" }}>Profile</Text>
                </View>

              </View>




              <View style={{ marginTop: scale(10), flexDirection:'row', alignItems:'center', justifyContent:'space-between', paddingHorizontal: scale(20) }}>

              <View>
                  <Text style={{ fontWeight: 600, fontSize:scale(10) }}>Toyota Camry</Text>

                <Text style={{ paddingVertical: scale(5), fontSize: scale(9) }}>Air Conditioning and Heating</Text>


              </View>

              

                  <View style={{alignItems:'center', textAlign:'center', justifyContent:'center'}}>
                <TouchableOpacity activeOpacity={0.7}  onPress={Details}>
                  <View style={styles.btn2}>
                    <Text style={{ fontSize: scale(13), fontWeight: 600, color: '#f17a28' }}>View Info</Text>
                  </View>
                </TouchableOpacity>
                  </View>
              </View>










            </View>


          


































          </View>



        }




      </ScrollView>























      {/* <View style={{ marginBottom: scale(55),  gap: 20, flexDirection: 'row', justifyContent: 'space-evenly', }}>



        <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('CarOwnerDashboard')}>
          <View style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: scale(5), }} >
            <Icon name="home" size={scale(15)} color="gray" />
            <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }} >Home</Text>

          </View>
        </TouchableOpacity>




        <View style={{ justifyContent: 'center', alignItems: 'center' }} >
          <Icon2 name="home-repair-service" size={scale(15)} color="#f17a28" />
          <Text style={{ fontSize: scale(10), fontWeight: 600, color: '#f17a28' }}>Services</Text>

        </View>

        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <Icon2 name="chat" size={scale(15)} color="gray" />
          <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Chat</Text>

        </View>



        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <Icon2 name="person" size={scale(15)} color="gray" />
          <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Profile</Text>

        </View>






      </View> */}








      {show &&
        <BottomSheet
          ref={sheetRef}
          index={1}
          snapPoints={snapPoints}
          enableDynamicSizing={false}
          onChange={handleSheetChange}
        >


          <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>


            <ScrollView>




              <TouchableOpacity onPress={() => setShow(false)} activeOpacity={0.7}>
                <Icon2 name="cancel" size={scale(25)} style={{ paddingHorizontal: scale(10) }} />
              </TouchableOpacity>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: scale(20), marginTop: scale(20) }}>

                <View>
                  <Text style={{ fontWeight: 800, fontSize: scale(12) }}>Scheduled</Text>
                  <Text style={{ paddingVertical: scale(2), fontSize: scale(9) }}>14/12/2024</Text>
                </View>

                <View style={{ backgroundColor: 'green', width: scale(85), height: scale(25), borderRadius: 5, justifyContent: 'center', alignItems: 'center' }} >
                  <Text style={{ color: 'white', fontSize: scale(11) }}>Completed</Text>
                </View>


              </View>

              <View style={{ borderWidth: 0.3, marginTop: scale(30), width: scale(330), marginLeft: scale(10), borderColor: 'gray' }}></View>

              <View style={{ marginTop: scale(20), paddingHorizontal: scale(20) }}>
                <Text style={{ fontSize: scale(14), fontWeight: 700 }}>Toyota Camry</Text>
                <Text style={{ fontWeight: 400, fontSize: scale(10), marginTop: scale(10) }}>Suspension And Steering. it's difficult turning and steering. I have not been able to use the  car for the past 2 days.</Text>

              </View>


              <View style={{ borderWidth: 0.3, marginTop: scale(30), width: scale(330), marginLeft: scale(10), borderColor: 'gray' }}></View>


              <View style={{ marginTop: scale(30), paddingHorizontal: scale(20) }}>



                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }} >

                  <Image source={require('../../images/image2.png')} style={{ width: scale(40), height: scale(40), borderRadius: 50 }} />

                  <Text style={{ marginRight: scale(100), fontWeight: 800, marginTop: scale(5) }}>Rex Car Repairs</Text>

                  <TouchableOpacity activeOpacity={0.6}>

                    <Text style={{ fontWeight: 900, fontSize: scale(10), marginTop: scale(20), fontSize: scale(12), color: "#f17a28", marginRight: scale(10) }}> View Profile</Text>
                  </TouchableOpacity>

                </View>








                <View style={{ marginLeft: scale(50), marginTop: scale(-10), gap: scale(10), flexDirection: 'row', }}>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 1.8km</Text>
                  <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                </View>



              </View>




              <View style={{ borderWidth: 0.3, marginTop: scale(30), width: scale(330), marginLeft: scale(10), borderColor: 'gray' }}></View>

              <View style={{ paddingHorizontal: scale(20), marginTop: scale(20) }}>

                <Text style={{ fontWeight: 700 }}>Write a Review</Text>

                <View style={{ marginTop: scale(10) }}>



                  <TextInput
                    editable
                    multiline
                    numberOfLines={4}
                    maxLength={40}
                    onChangeText={text => onChangeText(text)}
                    value={value}
                    style={styles.textInput}
                    placeholder='Type your Opinion..'
                  />
                </View>









                <Text style={{ fontWeight: 500, marginTop: scale(15) }}>Score</Text>

                <View style={{ flexDirection: 'row', paddingVertical: scale(5) }}>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>
                  <Text> <Icon name="star-outline" size={scale(25)} style={{ color: '#f17a28' }} /></Text>


                </View>




                <TouchableOpacity activeOpacity={0.7} >
                  <View style={styles.btn3}>
                    <Text style={{ color: '#f17a28', fontWeight: 600 }}>Submit</Text>
                  </View>
                </TouchableOpacity>





              </View>







            </ScrollView>

          </BottomSheetScrollView>




        </BottomSheet>}





        <View style={{height:scale(40), backgroundColor:'whitesmoke'}}></View>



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
    height: scale(38),
    width: scale(305),
    backgroundColor: 'transparent',
    marginTop: scale(35),
    borderColor: '#f17a28',
    borderWidth: 1,
    borderRadius: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    // elevation:5


  },








  btn2: {
    height: scale(30),
    width: scale(130),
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
    fontSize: scale(11),
    fontWeight: 600,
    borderBottomWidth: scale(2),
    paddingBottom: scale(3),
    borderBottomColor: 'black',
    color: 'white'

  },


  notActive: {
    fontSize: scale(11),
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


export default Services