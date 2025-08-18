




import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Animated, KeyboardAvoidingView, TouchableWithoutFeedback, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';


import { Stoploading, ClearMessage, ClearError, LoginUser } from "../../slice/SignUpSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';



import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";


import MapView, { Marker } from 'react-native-maps';

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import Toast from 'react-native-toast-message';












const Cancellation = () => {

  const navigation = useNavigation();
  const internetState = useNetInfo();
  const loggedInUser = AsyncStorage.getItem('role')
  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)
  const sheetRef = useRef(null);
  const options = ['Longer Time to Accept', 'Mechanic Not Moving', 'Service no Longer Needed', 'Want to Change Mechanic',];
  const [selectedOption, setSelectedOption] = useState(null);

  const [other, setOther] = useState(false)

  const [value, onChangeText] = useState('');

  console.log(value)


  
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')





  const Select = () => {



    if(selectedOption === null && value === ''){
      setError('Please select a cancellation reason or Provide other reasons')
   
     
    }else{
      setMessage('Reason Registered Successfully!')
     // console.log('i selected', selectedOption)

 
     
    }
  
  }




    const Success = ()=>{
    
      if(message){
        setMessage('')
         navigation.navigate('CarOwnerDashboard')
          
      }
    
    }


           
             const showSuccessToast = () => {
               Toast.show({
                 type: 'success',
                 text1: '✅  Successful',
                 text2: message,
                 position:'top',
                 topOffset:60,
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
           topOffset:60,
           onHide:()=>RemoveError(),
         });
       }
     
     
       useEffect(()=>{
        showErrorToast() 
       },[error])





     

  const ToggleOther = () => {
    setOther(!other)
    setSelectedOption(null)
  }








  const handleCheck = (option) => {
    setSelectedOption(option === selectedOption ? null : option);
    setOther(false)
  };





















  //  useEffect(()=>{
  //       AsyncStorage.getItem('accessToken').then((value)=>{
  //         const decoded = jwtDecode(value);

  //         if (decoded.exp < Date.now() / 1000) {
  //           navigation.navigate('Login')
  //           }
  //       })


  //   },[])












  const AgeCheckbox = ({ label, isChecked, onCheck }) => (
    <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
      <View style={{ display: 'flex', paddingVertical: scale(20), justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ fontWeight: 500 }}>{label}</Text>
        <Icon2 name={isChecked ? 'radio-button-checked' : 'radio-button-unchecked'} color={isChecked ? "#f17a28" : '#f17a28'} size={scale(20)} />

      </View>

    </TouchableOpacity>
  );








  return (




    <View style={{ flex: 1 }}>
      <StatusBar style="dark" />



          <View style={{zIndex: 999,}}>
                                    {error  ? <Toast /> : ""  }
                          
                                             {message ? <Toast /> : ""  }
              
                              </View>
      




      <View style={{flexDirection:'row', marginTop:scale(50), paddingHorizontal:scale(30), alignItems:'center'}} >

          <TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate('RequestService')}>
            <Icon4 name="arrow-left-long" size={scale(17)}  style={{color:"black"}}/>       
            </TouchableOpacity>


            <View style={{position:'absolute', left:0, right:0, left:0, bottom:0, margin:'auto', alignItems:'center'}}>
              <Text style={{fontSize:scale(13), fontWeight:600}}>Cancellation Reason</Text>
            </View>

      </View>











      <ScrollView >
        <View style={{ width: screenWidth - 40, alignSelf: 'center', marginTop: scale(20) }}>

          {options.map((option) => (
            <TouchableOpacity activeOpacity={0.9} key={option} onPress={() => handleCheck(option)} >


              <View key={option}
                style={{ paddingHorizontal: scale(5) }} onPress={() => handleCheck(option)} >


                <AgeCheckbox
                  key={option}
                  label={option}
                  isChecked={selectedOption === option}
                  onCheck={() => handleCheck(option)}
                />

              </View>
            </TouchableOpacity>

          ))}



          <TouchableOpacity activeOpacity={0.7} onPress={ToggleOther}>



            <View style={{ paddingHorizontal: scale(5), paddingVertical: scale(10), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>

              <Text style={{ fontWeight: 500 }}>Other Reasons</Text>

              <Text>

                {!other &&
                  <Icon2 name='arrow-forward-ios' size={scale(25)} />
                }

                {other &&
                  <Icon3 name='arrow-down' size={scale(25)} />}

              </Text>



            </View>

          </TouchableOpacity>

          {other &&

            <View style={{ marginTop: scale(5) }}>
              <Text style={{ paddingHorizontal: scale(5), fontWeight: 400, fontSize: scale(11), marginTop: scale(5) }}>Other Reasons</Text>

              <SafeAreaView style={{ marginTop: scale(5), borderBottomColor: '#000', borderColor: 'gray', width: scale(310), borderRadius: 15, height: scale(90), borderWidth: 1, }}>

                <TextInput
                  editable
                  multiline
                  numberOfLines={4}
                  maxLength={100}
                  onChangeText={text => onChangeText(text)}
                  value={value}
                  style={{ padding: scale(13), borderColor: 'gray' }}
                  placeholder='Describe your reason.....'
                />
              </SafeAreaView>


            </View>
          }
        </View>


        <View style={{ justifyContent: 'center', alignItems: 'center',  }}>


          <TouchableOpacity activeOpacity={0.7}   onPress={Select}>
            <View style={styles.btn2}>
              <Text style={{ color: 'white' }}>Done</Text>
            </View>
          </TouchableOpacity>
        </View>





      </ScrollView>










    </View>





  )
}







const styles = StyleSheet.create({


  btn2: {
    height: scale(50),
    color: 'white',
    width: scale(270),
    backgroundColor: '#f17a28',
    marginTop: scale(95),
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom:scale(20)


  },





  container: {
    borderBottomColor: '#000',
    borderBottomWidth: 1,
  },
  textInput: {
    paddingHorizontal: scale(10),
    borderWidth: 0.3,
    height: scale(80)


  },




  container2: {
    flex: 1,
    // paddingTop: 200,

  },
  contentContainer: {
    flex: 1,
    padding: 14,
    zIndex: 1,
    //  backgroundColor:'whitesmoke',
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


export default Cancellation