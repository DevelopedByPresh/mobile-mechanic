import { View, Alert, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"


import React, { useState, useEffect, useRef } from "react"

import { useNavigation } from '@react-navigation/native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'

import SelectDropdown from 'react-native-select-dropdown'

import { ClearMessage, ClearError, RegisterCarOwner, } from "../../slice/RegisterCarOwnerSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from "jwt-decode";
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { StatusBar } from 'expo-status-bar';


import Toast from 'react-native-toast-message';







const CarOwnerProfileStep2 = () => {
  const navigation = useNavigation()

  const dispatch = useDispatch()
  const internetState = useNetInfo();







  const error = useSelector((state) => state.registerCarOwner?.error)
  const message = useSelector((state) => state.registerCarOwner?.message)
  const loading = useSelector((state) => state.registerCarOwner?.loading)








  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)

  const [step, setStep] = useState(1);
  const totalSteps = 2;



  console.log(message)






  const [user, setUser] = useState('')






  const RemoveError = () => {
    dispatch(ClearError())


  }




  const Success = () => {

    if (message) {
      dispatch(ClearMessage())
      navigation.navigate('CarOwnerDashboard')

    }

  }



  const showSuccessToast = () => {
    Toast.show({
      type: 'success',
      text1: '✅  Successful',
      text2: message,
      position: 'top',
      topOffset: 60,
      onHide: () => Success(),
    });
  }



  useEffect(() => {

    showSuccessToast()


  }, [message])





  const showErrorToast = () => {
    Toast.show({
      type: 'error',
      text1: '🚫   error',
      text2: error,
      position: 'top',
      topOffset: 65,
      onHide: () => RemoveError(),
    });
  }


  useEffect(() => {
    showErrorToast()
  }, [error])

















  async function GetRole() {
    const value = await AsyncStorage.getItem('accessToken')
    const decoded = jwtDecode(value);
    const Role = decoded?.role
    AsyncStorage.setItem('role', Role)

    console.log(Role)


  }


  useEffect(() => {
    GetRole()

  }, [])










  const Year = [

    2000, 2001, 2002,
    2003,
    2004,
    2005,
    2006,
    2007,
    2008,
    2009,
    2010,
    2011,
    2012,
    2013,
    2014,
    2015,
    2016,
    2017,
    2018,
    2019,
    2020,
    2021,
    2022,
    2023,
    2024,
    2025,




  ];




  const Vehicle = ['Truck', 'Van', 'SUV', 'Sedan', 'coupe', 'Other'];







  const [vehicleData, setVehicleData] = useState([{ vehicleModel: "", type: "", manufactureYear: null }]);





  const handleAddInput = () => {
    setVehicleData([...vehicleData, { vehicleModel: "", type: "", manufactureYear: null }]);


  };











  // function to regsiter car owner step 2 start
  const RegisterCarOwnerStep2 = () => {

    if (internetState.isConnected === false) {
      Alert.alert(
        "No Internet Connection!",
        "Please check your Internet Connection.",
        [{ text: "Okay" }]
      );
    } else {
      dispatch(RegisterCarOwner(vehicleData))

    }





  }



  // function to regsiter car owner step 2 end



  const handleDeleteInput = (index) => {
    const newArray = [...vehicleData];
    newArray.splice(index, 1);
    setVehicleData(newArray);


  };










  async function GetData() {
    const value = await AsyncStorage.getItem('LoginEmail')
    setEmail(value)
  }



  async function GetToken() {
    const value = await AsyncStorage.getItem('accessToken')
    const decoded = jwtDecode(value);
    const userId = decoded?.userId
    AsyncStorage.setItem('userID', userId)
  }


  async function GetUser() {
    const value = await AsyncStorage.getItem('user')
    setUser(value)
  }


  useEffect(() => {
    GetData()
    GetToken()
    GetUser()
  }, [])




  // functions for image pick start























  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>

      <StatusBar style='dark' />


       <View style={{zIndex:999}}>
      
                {error  ? <Toast /> : ""  }
            
               {message ? <Toast /> : ""  }
      
            </View>
            




    

      <View style={{ height: scale(90) }}>
        <TouchableOpacity activeOpacity={0.7}>
          <Icon2 name="arrow-back" size={scale(25)} style={{ paddingHorizontal: scale(20), marginTop: scale(40) }} onPress={() => navigation.navigate('CarOwnerProfileStep1')} />


        </TouchableOpacity>



        <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingHorizontal: scale(20), }}>

          <TouchableOpacity activeOpacity={0.7}  >
            <View style={styles.btn3}>
              <Text style={{ fontSize: scale(10), alignItems: 'center', fontWeight: 'bold', color: '#f17a28' }}>3 of 3 </Text>
            </View>
          </TouchableOpacity>

        </View>

        <View style={{ marginTop: scale(-5) }}>
          <Text style={{ color: 'black', textAlign: 'center', fontWeight: 'bold', fontSize: scale(14) }}>Create Your Profile</Text>
          <Text style={{ color: 'gray', textAlign: 'center', fontSize: scale(11), marginTop: scale(12) }}>Let's get you started with your Profile</Text>




        </View>


      </View>


      <ScrollView showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false} style={{ flex: 1, marginTop: scale(60), }}>

        <View style={{ marginTop:scale(5) }}>


          {vehicleData && vehicleData.map((item, index,) => (

            <View style={{ paddingVertical: scale(20), width: screenWidth - 40, alignSelf: 'center', justifyContent: 'center', display: 'flex' }} key={index} >







              {vehicleData.length > 1 ?

                <View style={{ marginLeft: scale(15), marginTop: 10 }}>

                  <Text style={{ fontWeight: 'bold', fontSize: 17, color: '#f17a28' }}> Car {index + 1}</Text>
                </View> : ""}




              <Text style={{ marginLeft: scale(9), paddingVertical: scale(10), fontWeight: scale(400), fontSize: scale(11), marginTop: scale(15) }}>Vehicle Make and Model</Text>

              <TextInput
                name='vehicleModel'
                placeholder='Eg Toyota Corolla..'
                style={styles.input}

                onChangeText={(value,) => {
                  item.vehicleModel = value
                  setVehicleData.vehicleModel = value
                }}

                value={vehicleData.vehicleModel}
              />





              <View style={{}}>
                <Text style={{ marginLeft: scale(9), paddingVertical: scale(10), fontWeight: scale(400), fontSize: scale(11), marginTop: scale(10) }}>Year of Manufacture</Text>
                <SelectDropdown
                  name='manufactureYear'
                  value={item.manufactureYear}
                  data={Year}
                  onSelect={(selectedItem, index) => {
                    item.manufactureYear = selectedItem
                    setVehicleData.manufactureYear = selectedItem
                  }}
                  renderButton={(selectedItem, isOpened) => {
                    return (
                      <View style={styles.dropdownButtonStyle}>

                        <Text style={styles.dropdownButtonTxtStyle}>
                          {(selectedItem && selectedItem) || 'Select Year...'}
                        </Text>
                        <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
                      </View>
                    );
                  }}
                  renderItem={(item, index, isSelected) => {
                    return (
                      <View style={{ ...styles.dropdownItemStyle, ...(isSelected && { backgroundColor: '#f17a28' }) }}>

                        <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
                      </View>
                    );
                  }}
                  showsVerticalScrollIndicator={false}
                  dropdownStyle={styles.dropdownMenuStyle}
                />
              </View>














              <Text style={{ marginLeft: scale(9), paddingVertical: scale(10), fontWeight: scale(400), fontSize: scale(11), marginTop: scale(15) }}>Vehicle Type</Text>

              <SelectDropdown
                name='type'
                value={item.type}
                data={Vehicle}
                onSelect={(selectedItem, index) => {
                  item.type = selectedItem
                  vehicleData.type = selectedItem
                  console.log(vehicleData)


                }}
                renderButton={(selectedItem, isOpened) => {
                  return (
                    <View style={styles.dropdownButtonStyle}>
                      {selectedItem && (
                        <Icon name={selectedItem.icon} style={styles.dropdownButtonIconStyle} />
                      )}
                      <Text style={styles.dropdownButtonTxtStyle}>
                        {(selectedItem && selectedItem) || 'Select Type...'}
                      </Text>
                      <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
                    </View>
                  );
                }}
                renderItem={(item, index, isSelected) => {
                  return (
                    <View style={{ ...styles.dropdownItemStyle, ...(isSelected && { backgroundColor: '#f17a28' }) }}>
                      <Icon name={item.icon} style={styles.dropdownItemIconStyle} />
                      <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
                    </View>
                  );
                }}
                showsVerticalScrollIndicator={false}
                dropdownStyle={styles.dropdownMenuStyle}
              />







            </View>

          ))}




          {vehicleData?.length > 1 && (
            <TouchableOpacity activeOpacity={0.8} onPress={handleDeleteInput}>
              <Text style={{ position: 'absolute', right: 17, top: -10, fontWeight: 700, fontSize: scale(14), color: '#f17a28' }}>Delete Car</Text>

            </TouchableOpacity>
          )}


        </View>



        <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>



          {vehicleData?.length > 0 && (


            <TouchableOpacity activeOpacity={0.8} onPress={handleAddInput}>
              <Text style={{ fontWeight: 700, fontSize: scale(14), marginTop: 30, color: '#f17a28', }}>Add Another Car</Text>

            </TouchableOpacity>

          )}





          <TouchableOpacity onPress={RegisterCarOwnerStep2} activeOpacity={0.6} >
            <View style={styles.btn}>
              <Text style={{ fontSize: scale(13), fontWeight: 400, color: 'white' }}> {loading ? <ActivityIndicator size="small" color="white" /> : 'Save & Continue'} </Text>
            </View>
          </TouchableOpacity>

        </View>






      </ScrollView>


<View style={{height:scale(38)}}></View>

    </View>
  )
}



export default CarOwnerProfileStep2



const styles = StyleSheet.create({

  chipIcon: {
    color: 'whitesmoke'
  },

  multiSelectBackdrop: {
    backgroundColor: 'rgba(255, 183, 0, 0.2)',
  },
  multiSelectBox: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#bbb',
    padding: 12,
    marginBottom: 5,
    width: 395,
    marginLeft: 5,
    // elevation:15
  },


  multiSelectChipContainer: {
    borderWidth: 0.2,
    backgroundColor: 'gray',
    borderRadius: 8,
    elevation: 15,
    marginLeft: 10,


  },
  multiSelectChipText: {
    color: 'whitesmoke',
    fontSize: 14.5
  },



  input: {
    height: scale(40),
    // margin: 12,
    padding: 10,
    borderRadius: 10,
    width: scale(320),

    borderWidth: 0.6,
    backgroundColor: '#F2F3F5',
    elevation: 15,
    borderColor: 'gray'


  },



  input2: {
    height: 45,
    margin: 12,
    padding: 10,
    borderRadius: 10,
    width: 390,

    borderWidth: 0.2,
    backgroundColor: '#F2F3F5',
    elevation: 15,
    borderColor: 'gray'


  },

  dropdownButtonStyle: {
    width: scale(320),
    justifyContent: 'center',
    textAlign: 'center',
    height: 50,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(12),
    marginTop: scale(2),
    borderWidth: 0.2,
    backgroundColor: '#F2F3F5',
    elevation: 10,
    borderColor: 'gray'
  },
  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: scale(12),
    fontWeight: '400',
    color: 'black',
  },
  dropdownButtonArrowStyle: {
    fontSize: 25,
  },
  dropdownButtonIconStyle: {
    fontSize: 28,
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




  placeholderImage: {
    width: scale(30),
    height: scale(30)


  },

  placeholderWorkImage: {
    width: scale(20),
    height: scale(20)

  },


  realImage: {
    width: scale(60),
    height: scale(60),
    resizeMode: 'cover',
    borderRadius: scale(50)

  },


  workImage: {
    width: scale(50),
    height: scale(50),
    resizeMode: 'cover',


  },



  btn2: {
    height: scale(45),
    width: scale(50),
    backgroundColor: '#f17a28',
    marginTop: scale(25),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 20


  },



  btn3: {
    height: scale(30),
    width: scale(50),
    backgroundColor: '#F1F2FF',
    // marginTop: scale(10),
    borderRadius: 50,
    justifyContent: 'center',

    textAlign: 'center',
    alignItems: 'center'
    //elevation:5


  },




  btn: {
    height: scale(50),
    width: scale(280),
    backgroundColor: '#f17a28',
    marginTop: scale(35),
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 20,
    marginBottom:scale(20)


  },

  indicatorContainer: {
    flexDirection: 'row',
    marginTop: scale(5),
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(10)
  },
  stepIndicator: {
    width: scale(20),
    height: scale(20),
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#E7E7E7',
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeStep: {
    borderColor: '#f17a28',
    backgroundColor: '#f17a28',
  },
  stepText: {
    color: '#E7E7E7',
    fontWeight: 'bold',
    fontSize: scale(12),
  },
  activeStepText: {
    color: 'white',
  },
  line: {
    width: scale(250),
    height: scale(2),
    backgroundColor: '#E7E7E7',
    marginHorizontal: scale(10),
  },
  activeLine: {
    backgroundColor: '#f17a28',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  backButton: {
    backgroundColor: '#E7E7E7',
    marginRight: 10,
  },
  backButtonText: {
    color: 'gray',
    fontWeight: 'bold',
  },
  nextButton: {
    backgroundColor: 'pink',
  },
  nextButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },



  centeredView2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.85)'

  },


  centeredView2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)'

  },



  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)'

  },


  modalView2: {
    margin: 20,
    position: 'absolute',
    bottom: -40,
    width: scale(440),
    height: scale(200),
    backgroundColor: '#182c25',
    borderRadius: 50,
    padding: 35,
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
  modalView: {
    margin: 20,
    position: 'absolute',
    bottom: -50,
    width: scale(440),
    height: scale(230),
    backgroundColor: '#182c25',
    borderRadius: 50,
    padding: 35,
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
    marginTop: 10,
    textAlign: 'center',
    color: 'white',

  },








})