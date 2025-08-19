

import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, TouchableWithoutFeedback, Pressable, Platform, Alert, Modal, ActivityIndicator, Text, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/Octicons'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { MoreOrLess } from "@rntext/more-or-less";


import AsyncStorage from '@react-native-async-storage/async-storage';

import { StatusBar } from 'expo-status-bar';


import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'











const MechanicNotification = () => {

  const navigation = useNavigation();
  const internetState = useNetInfo();

  const loggedInUser = AsyncStorage.getItem('role')

  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)
  const [modalVisible, setModalVisible] = useState(false);
  const [show, setShow] = useState(false)
   const [showOptions, setShowOptions] = useState(false);














  return (




     <TouchableWithoutFeedback onPress={() => setShowOptions(false)}>




    <View style={{ flex: 1, alignSelf: 'center' }}  >
      <StatusBar style='dark' />



    <View style={{backgroundColor:'whitesmoke', height:scale(100)}}>


       <View style={{ paddingHorizontal: scale(10),   marginTop: scale(50), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>

          <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('MechanicDashboard')}>


            <View >
              <Text >
                <Icon2 name="arrow-back" size={scale(30)} />
              </Text>
            </View>
          </TouchableOpacity>


          <Text style={{ fontSize: scale(17), fontWeight: 600 }}>Notification</Text>


          <TouchableOpacity onPress={() => setShowOptions(!showOptions)}>


            <View >
              <Text  >
                <Icon name="dots-horizontal-circle" size={scale(30)}  />
              </Text>
            </View>
          </TouchableOpacity>







        </View>

    </View>

      
       



      {showOptions && (
        <View style={styles.dropdownCard}>
          <TouchableOpacity onPress={() => {
            // handle mark as unread
            setShowOptions(false);
          }}>
            <Text style={styles.dropdownItem}>🔵 Mark all as read</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => {
            // handle clear all
            setShowOptions(false);
          }}>
            <Text style={styles.dropdownItem}>❌ Clear all</Text>
          </TouchableOpacity>
        </View>
      )}











      <ScrollView  >




        {/* recent start */}

        <View style={{  alignSelf: 'center', paddingHorizontal: scale(25), marginTop: scale(20) }}>
          <Text style={{ fontWeight: 600 }}>Recent</Text>

          <View style={{  alignSelf: 'center',  }}>
            


                   <View style={{flexDirection:'row', marginTop:scale(20), paddingHorizontal:scale(5), alignItems:'center', gap:scale(15)}}>
                 <Icon5 color='#f17a28' name="dot-fill" />
                  <Text style={{ fontWeight: 600,  }}>Car Service Completion</Text>

              </View>


            <View style={{ flexDirection: 'row', marginTop: scale(10) }}>

              <Text style={{}}> <Icon color='#f17a28' name="clock" />  </Text>

              <MoreOrLess
                numberOfLines={3}
                //   textComponent={CustomText}
                textButtonStyle={{ color: '#f17a28' }}
                textStyle={{ fontWeight: 300, fontSize: scale(10), paddingHorizontal: scale(20) }}
                animated
              >
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
                been the industry's standard dummy text ever since the 1500s, when an unknown printer took
                a galley of type and scrambled it to make a type specimen book.
                
              </MoreOrLess>


            </View>

            <Text style={{ marginTop: scale(10), paddingHorizontal: scale(10), fontSize: scale(10) }}>3 mins ago</Text>

          </View>




          <View style={{  alignSelf: 'center', paddingHorizontal: scale(5), marginTop: scale(10) }}>


            

              <View style={{flexDirection:'row', marginTop:scale(20), paddingHorizontal:scale(5), alignItems:'center', gap:scale(15)}}>
                 <Icon5 color='#f17a28' name="dot-fill" />
                  <Text style={{ fontWeight: 600,  }}>Car Service Completion</Text>

              </View>


            <View style={{ flexDirection: 'row', marginTop: scale(10) }}>

              <Text style={{}}> <Icon color='#f17a28' name="clock" />  </Text>

              <MoreOrLess
                numberOfLines={3}
                //   textComponent={CustomText}
                textButtonStyle={{ color: '#f17a28' }}
                textStyle={{ fontWeight: 300, fontSize: scale(10), paddingHorizontal: scale(20) }}
                animated>

                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
                been the industry's standard dummy text ever since the 1500s, when an unknown printer took
                a galley of type and scrambled it to make a type specimen book.
              </MoreOrLess>


            </View>

            <Text style={{ marginTop: scale(10), paddingHorizontal: scale(10), fontSize: scale(10) }}>24 mins ago</Text>

          </View>





          <View style={{  alignSelf: 'center', paddingHorizontal: scale(5), marginTop: scale(10) }}>


              <View style={{flexDirection:'row', marginTop:scale(20), paddingHorizontal:scale(5), alignItems:'center', gap:scale(15)}}>
                 <Icon5 color='#f17a28' name="dot-fill" />
                  <Text style={{ fontWeight: 600,  }}>Mechanic Arrival</Text>

              </View>
              
          


            <View style={{ flexDirection: 'row', marginTop: scale(10) }}>

              <Text style={{}}> <Icon color='#f17a28' name="clock" />  </Text>

              <MoreOrLess
                numberOfLines={3}
                //   textComponent={CustomText}
                textButtonStyle={{ color: '#f17a28' }}
                textStyle={{ fontWeight: 300, fontSize: scale(10), paddingHorizontal: scale(20) }}
                animated>

                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
                been the industry's standard dummy text ever since the 1500s, when an unknown printer took
                a galley of type and scrambled it to make a type specimen book.
              </MoreOrLess>


            </View>

            <Text style={{ marginTop: scale(10), paddingHorizontal: scale(10), fontSize: scale(10) }}>24 mins ago</Text>

          </View>







        </View>


        {/* recent end */}





        

















        {/* earlier start */}


        <View style={{   alignSelf: 'center', paddingHorizontal: scale(25), marginTop: scale(40) }}>
          <Text style={{ fontWeight: 600 }}>Earlier</Text>

          <View style={{ alignSelf: 'center', paddingHorizontal: scale(5) }}>


              <View style={{flexDirection:'row', marginTop:scale(20), paddingHorizontal:scale(5), alignItems:'center', gap:scale(15)}}>
                 <Icon5 color='gray' name="dot-fill" />
                  <Text style={{ fontWeight: 600, color:'gray' }}>Mechanic Arrival</Text>

              </View>


            <View style={{ flexDirection: 'row', marginTop: scale(10) }}>

              <Text> <Icon color='gray' name="clock" />  </Text>

              <MoreOrLess
                numberOfLines={3}
                //   textComponent={CustomText}
                textButtonStyle={{ color: 'gray' }}
                textStyle={{ fontWeight: 300, color: 'gray', fontSize: scale(10), paddingHorizontal: scale(20) }}
                animated
              >
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
                been the industry's standard dummy text ever since the 1500s, when an unknown printer took
                a galley of type and scrambled it to make a type specimen book.
              </MoreOrLess>


            </View>

            <Text style={{ marginTop: scale(10), color: 'gray', paddingHorizontal: scale(10), fontSize: scale(10) }}>3 days ago</Text>

          </View>




            <View style={{ alignSelf: 'center', paddingHorizontal: scale(5) }}>


              <View style={{flexDirection:'row', marginTop:scale(20), paddingHorizontal:scale(5), alignItems:'center', gap:scale(15)}}>
                 <Icon5 color='gray' name="dot-fill" />
                  <Text style={{ fontWeight: 600, color:'gray' }}>Mechanic Arrival</Text>

              </View>


            <View style={{ flexDirection: 'row', marginTop: scale(10) }}>

              <Text> <Icon color='gray' name="clock" />  </Text>

              <MoreOrLess
                numberOfLines={3}
                //   textComponent={CustomText}
                textButtonStyle={{ color: 'gray' }}
                textStyle={{ fontWeight: 300, color: 'gray', fontSize: scale(10), paddingHorizontal: scale(20) }}
                animated
              >
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
                been the industry's standard dummy text ever since the 1500s, when an unknown printer took
                a galley of type and scrambled it to make a type specimen book.
              </MoreOrLess>


            </View>

            <Text style={{ marginTop: scale(10), color: 'gray', paddingHorizontal: scale(10), fontSize: scale(10) }}>3 days ago</Text>

          </View>




          <View style={{  alignSelf: 'center', paddingHorizontal: scale(5), marginTop: scale(10) }}>

              <View style={{flexDirection:'row', marginTop:scale(20), paddingHorizontal:scale(5), alignItems:'center', gap:scale(15)}}>
                 <Icon5 color='gray' name="dot-fill" />
                  <Text style={{ fontWeight: 600, color:'gray' }}>Car Service Completion</Text>

              </View>


            
            <View style={{ flexDirection: 'row', marginTop: scale(10) }}>

              <Text style={{}}> <Icon color='gray' name="clock" />  </Text>

              <MoreOrLess
                numberOfLines={3}
                //   textComponent={CustomText}
                textButtonStyle={{ color: 'gray' }}
                textStyle={{ fontWeight: 300, color: 'gray', fontSize: scale(10), paddingHorizontal: scale(20) }} animated>


                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
                been the industry's standard dummy text ever since the 1500s, when an unknown printer took
                a galley of type and scrambled it to make a type specimen book.


              </MoreOrLess>


            </View>

            <Text style={{ marginTop: scale(10), marginBottom:scale(20), color: 'gray', paddingHorizontal: scale(10), fontSize: scale(10) }}>6 days ago</Text>

          </View>



          








        </View>

        {/* earlier end */}



      </ScrollView>














   

   <View style={{height:scale(40), backgroundColor:'whitesmoke'}}></View>


    </View>

     </TouchableWithoutFeedback>










  )
}







const styles = StyleSheet.create({




   dropdownCard: {
    position: 'absolute',
    top: scale(70), // adjust based on where your icon is
    right: scale(20),
    width: scale(120),
    backgroundColor: 'white',
    borderRadius: 10,
    paddingVertical: scale(10),
    paddingHorizontal: scale(12),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
    zIndex: 999,
  },
  dropdownItem: {
    paddingVertical: 10,
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },







  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scale(-520),
    marginLeft: scale(200),
    height: scale(80),
    width: scale(110),

    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 10,
    textAlign: 'center',
    fontWeight: 'bold'
  },



});


export default MechanicNotification