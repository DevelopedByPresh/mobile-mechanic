




import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Animated, TouchableWithoutFeedback, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"

import Svg, { Path } from 'react-native-svg';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';

import { useSelector, useDispatch } from 'react-redux';



import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";



import { scale, verticalScale, } from 'react-native-size-matters'




import Toast from 'react-native-toast-message';







const SelectMechanic = () => {

  const navigation = useNavigation();
  const internetState = useNetInfo();



  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')


     const mechanics = useSelector((state)=>state?.schedule?.mechanics)
 





  const [selectedOption, setSelectedOption] = useState(null);
  const sheetRef = useRef(null);

  const options = ['35 - 44', '45 - 64', '41 - 66',];











  const handleCheck = (option) => {
    setSelectedOption(option === selectedOption ? null : option);
  };



  const AgeCheckbox = ({ label, isChecked, onCheck }) => (
    <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
      <View style={{ justifyContent: 'center' }}>
        <Icon2 name={isChecked ? 'radio-button-checked' : 'radio-button-unchecked'} color={isChecked ? "#f17a28" : '#f17a28'} size={scale(20)} />
      </View>

    </TouchableOpacity>
  );








  const Select = () => {



    if(selectedOption === null){
      setError('Please select a mechanic to Proceed')
   
     
    }else{
      setMessage('Service Scheduled Successfully!')
      console.log('i selected', selectedOption)

 
     
    }
  
  }




    const Success = ()=>{
    
      if(message){
        setMessage('')
         navigation.navigate('Services')
          
      }
    
    }


           
             const showSuccessToast = () => {
               Toast.show({
                 type: 'success',
                 text1: '✅  Successful',
                 text2: message,
                 position:'top',
                 topOffset:80,
                 onHide:()=>Success(),
               });
             }
    
             
           
             useEffect(()=>{
            
                  showSuccessToast() 
            
            
             },[message])
    






  
  
  
      const RemoveError = ()=>{
        setError('')
    
      }
  
    
     
       const showErrorToast = () => {
         Toast.show({
           type: 'error',
           text1: '🚫   error',
           text2: error,
           position:'top',
           topOffset:80,
           onHide:()=>RemoveError(),
         });
       }
     
     
       useEffect(()=>{
        showErrorToast() 
       },[error])
     















  return (




    <View style={{ flex: 1, }}>

      <StatusBar style="dark" />





        
                        <View style={{zIndex: 999,}}>
                              {error  ? <Toast /> : ""  }
                    
                                       {message ? <Toast /> : ""  }
        
                        </View>



          <View style={{ height: scale(120), backgroundColor: 'whitesmoke' }}>
      
                      
                  
                      <TouchableOpacity activeOpacity={0.7}>
                          <Icon2 name="arrow-back" size={scale(25)} style={{ paddingHorizontal: scale(20), marginTop: scale(40) }} onPress={() => navigation.navigate('ScheduleServices')} />
      
                      </TouchableOpacity>
      
                      <View style={{ marginTop: scale(10), paddingHorizontal: scale(20) }}>
      
                         <Text style={{ fontSize: scale(13), fontWeight: 500, }}>Select Mechanic</Text>

                <Text style={{ fontSize: scale(9), fontWeight: 400, marginTop: scale(5) }}>Choose your Mechanic to confirm your Schedule.</Text>

      
      
                      </View>
      
      
                  </View>








        <ScrollView style={{ flex: 1 }} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>

          <View style={{ width: screenWidth - 40, marginTop: scale(10), alignSelf: 'center', alignItems: 'center', }}>





            {mechanics && mechanics.map((option) => (
              <TouchableOpacity activeOpacity={0.9} key={option?._id} onPress={() => handleCheck(option)} >


                <View key={option}
                  style={{
                    elevation: 8,
                    paddingHorizontal: scale(5),
                    marginTop: scale(10),

                    width: scale(310),
                    backgroundColor: 'white',
                    height: scale(130),
                    borderColor: selectedOption === option ? '#f17a28' : "gray",
                    borderWidth: selectedOption === option ? 0.7 : 0.2,
                    //  justifyContent:'center',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10

                  }} onPress={() => handleCheck(option)} >



                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(10) }} onPress={() => handleCheck(option)}>
                    <AgeCheckbox key={option} label={option} isChecked={selectedOption === option} onCheck={() => handleCheck(option)} />

                    <Image source={{uri:option?.profilePictureUri}} style={{ width: scale(60), height: scale(60), borderRadius:10 }} />



                  </View>


                  <View>



                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(20) }}>
                      <Text style={{ fontSize: scale(11), fontWeight: 700 }}>{option?.firstName + " " + option?.lastName}</Text>
                      <Icon2 name="call" size={scale(13)} style={{ backgroundColor: '#f17a28', padding: scale(6), borderRadius: 50, color: 'white' }} />
                      <Icon name="message" size={scale(13)} style={{ backgroundColor: '#f17a28', padding: scale(6), borderRadius: 50, color: 'white' }} />

                    </View>


                    <View style={{ marginTop: scale(15), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <Text style={{ fontSize: scale(8), fontWeight: 700 }}>Engine Repair</Text>
                      <Text style={{ fontSize: scale(8), fontWeight: 700 }}>Brake Services</Text>
                      <Text style={{ fontSize: scale(8), fontWeight: 700 }}>Suspension and steering</Text>

                    </View>



                    <View style={{ marginTop: scale(20), gap: scale(20), justifyContent: 'center', flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 18km</Text>
                      <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                      <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 name="star" color='#f17a28' size={scale(11)} /> 4.0</Text>
                    </View>

                  </View>

                </View>


              </TouchableOpacity>

            ))}




          </View>





          <View style={{ display: 'flex', marginBottom: scale(10), justifyContent: 'center', flexDirection: 'row', gap: 15, alignItems: 'center', alignSelf: 'center' }}>



            <TouchableOpacity activeOpacity={0.7} onPress={Select} >
              <View style={styles.buttons2}>
                <Text style={{ color: 'white', fontWeight: 500 }}>Proceed</Text>
              </View>
            </TouchableOpacity>

          </View>








        </ScrollView>

































    
        <View style={{height:scale(40)}}></View>


    </View>





  )
}







const styles = StyleSheet.create({




  LoadingContainer: {
    width: 300,
    height: 5,
    backgroundColor: '#eee',
    overflow: 'hidden',
  },
  line: {
    height: '100%',
    width: 100,
    backgroundColor: '#f17a28',
    // position: 'absolute',
  },






  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)'
  },






  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    width: scale(320),
    height: scale(170),
    //  marginTop:scale(400),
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
    marginBottom: 15,
    // textAlign: 'center',
  },












  input2: {
    height: scale(48),
    marginTop: scale(10),
    padding: 10,
    width: scale(340),
    borderRadius: 10,
    borderWidth: 0.2,
    backgroundColor: 'white',
    elevation: 10,
    borderColor: 'gray'


  },




  input: {
    height: scale(78),

    width: scale(340),
    borderRadius: 10,
    paddingLeft: 10,
    borderColor: 'gray',
    marginTop: 8,
    borderWidth: 1,




  },



  placeholderWorkImage: {
    width: scale(20),
    height: scale(20)

  },



  workImage: {
    width: scale(60),
    height: scale(60),
    resizeMode: 'cover',


  },

  dropdownButtonStyle: {
    width: scale(330),
    justifyContent: 'center',
    textAlign: 'center',
    height: 50,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(12),
    marginTop: scale(-4),
    borderWidth: 0.2,
    backgroundColor: 'white',
    elevation: 5,
    borderColor: 'gray'
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: scale(10),
    fontWeight: '400',
    color: 'black',
  },
  dropdownButtonArrowStyle: {
    fontSize: scale(20),
  },
  dropdownButtonIconStyle: {
    fontSize: scale(20),
    marginRight: 8,
  },
  dropdownMenuStyle: {
    backgroundColor: '#E9ECEF',
    borderRadius: 8,
  },
  dropdownItemStyle: {
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  dropdownItemTxtStyle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: '#151E26',
  },
  dropdownItemIconStyle: {
    fontSize: 28,
    marginRight: 8,
  },




  textColor1: {
    fontSize: scale(17),
    fontWeight: 700,
    color: '#f17a28'


  },

  textColor2: {
    fontSize: scale(17),
    fontWeight: 700,
    color: 'white'



  },








  btn: {
    height: scale(50),
    width: scale(340),
    backgroundColor: 'transparent',
    marginTop: scale(25),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#f17a28',
    borderWidth: 1,



  },


  btn2: {
    height: scale(50),
    color: 'white',
    width: scale(340),
    backgroundColor: '#f17a28',
    marginTop: scale(25),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'


  },







  buttons: {
    height: scale(40),
    width: scale(150),
    backgroundColor: 'transparent',
    marginTop: scale(25),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#f17a28',
    borderWidth: 1,



  },


  buttons2: {
    height: scale(50),
    color: 'white',
    width: scale(280),
    backgroundColor: '#f17a28',
    marginTop: scale(70),
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom:scale(20)


  },




  container2: {
    flex: 1,
    // paddingTop: 200,

  },
  contentContainer: {
    flex: 1,
    padding: 14,
    // zIndex:1
    //  alignItems: 'center',
  },



  container1: {
    flex: 1,

  },
  map: {
    flex: 1
  },


  placeholderImage: {
    width: 30,
    height: 30
  },


  container: {
    flex: 1,
  },
  animatedBox: {

    backgroundColor: "white",
    height: '150%',
    zIndex: 0,
    //  marginTop:40

  },

  itemContainer: {
    padding: 6,
    margin: 6
  },

  text: {
    color: "white",
    fontWeight: "600",
  },
  container1: {
    flex: 1,
    position: 'absolute',
    bottom: 0,
  },



});


export default SelectMechanic