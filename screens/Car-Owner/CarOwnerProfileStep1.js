import { View, Alert, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"


import React, { useState, useEffect, useRef } from "react"

import { useNavigation } from '@react-navigation/native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import * as ImagePicker from 'expo-image-picker';
import placeholderImage from "../../images/profile.png"
import placeholderWorkImage from "../../images/gallery-import.png"
import SelectDropdown from 'react-native-select-dropdown'

import { ClearMessage, ClearError, UpdateProfile, } from "../../slice/ProfileSlice"

import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from "jwt-decode";
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

import { StatusBar } from 'expo-status-bar';


import Toast from 'react-native-toast-message';




const Step1 = (
  {
    onPrevious,
    onNext,
    navigation,
    email,
    setEmail,
    state,
    setState,
    city,
    setCity,
    streetAddress,
    setStreetAddress,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    phoneNumber,
    setPhoneNumber,
    selectedImage,
    setSelectedImage,
    imageSource,
    pickImageAsync
  }

) => (



  <View style={{ flex: 1, marginTop: scale(-5), paddingHorizontal: scale(15) }}>

         <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end',  }}>

      <TouchableOpacity activeOpacity={0.7}  >
        <View style={styles.btn3}>
          <Text style={{ fontSize: scale(10), alignItems: 'center', fontWeight: 'bold', color: '#f17a28' }}>1 of 3 </Text>
        </View>
      </TouchableOpacity>

    </View>


     


    <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>


      <TouchableOpacity activeOpacity={0.8} onPress={pickImageAsync}>


        <View style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 1, marginTop: 5, width: scale(60), height: scale(60), borderRadius: 50, borderColor: '#f17a28' }}>
          <Image source={imageSource} style={selectedImage ? styles.realImage : styles.placeholderImage} />

          <View style={{ backgroundColor: 'gray', position: 'absolute', left: scale(50), top: scale(20), justifyContent: 'center', alignItems: 'center', marginTop: scale(10), width: scale(17), height: scale(17), borderRadius: 50, }}>
            <Image source={require('../../images/gallery.png')} style={{ width: scale(13), height: scale(13), }} />
          </View>


        </View>
      </TouchableOpacity>

    </View>



    <Text style={{ marginLeft: scale(6), paddingVertical: scale(5), fontWeight: scale(400), fontSize: scale(8), marginTop: scale(5) }}>Email</Text>

    <TextInput
      placeholder='Enter email..'
      style={styles.input}
      onChangeText={text => setEmail(text)}
      value={email}
      readOnly
    />


    <Text style={{ marginLeft: scale(6), marginTop: scale(13), paddingVertical: scale(5), fontWeight: scale(400), fontSize: scale(8) }}>First Name</Text>

    <TextInput
      placeholder='Enter your first Name..'
      type="email"
      style={styles.input}
      onChangeText={text => setFirstName(text)}
      value={firstName}
    />



    

    <Text style={{marginLeft:scale(6), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(8), marginTop:scale(13)}}>Last Name</Text>

  <TextInput
   placeholder='Enter your Last name..'
    style={ styles.input}
    onChangeText={text => setLastName(text)}
     value={lastName}
/>




<Text style={{marginLeft:scale(6), paddingVertical:scale(6), fontWeight:scale(400), fontSize:scale(8), marginTop:scale(13)}}>Phone Number</Text>

<TextInput
placeholder='Enter Phone number e.g. 08107724567'
style={ styles.input}
onChangeText={text => setPhoneNumber(text)}
value={phoneNumber}
/>





             <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingHorizontal: scale(20) }}>

      <TouchableOpacity activeOpacity={0.7} onPress={onNext} >
        <View style={styles.btnTrans}>
          <Text style={{ fontSize: scale(10), alignItems: 'center', fontWeight: 'bold', color: '#f17a28' }}>Next </Text>
        </View>
      </TouchableOpacity>

    </View>
    


  </View>
);




















const Step2 = (
  {
    onPrevious,
    onNext,
    navigation,
    email,
    setEmail,
    state,
    setState,
    city,
    setCity,
    streetAddress,
    setStreetAddress,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    phoneNumber,
    setPhoneNumber,
    selectedImage,
    setSelectedImage,
    imageSource,
    pickImageAsync,
    loading,
    RegisterCarOwnerStep1
  }

) => (



  <View style={{ flex: 1, marginTop: scale(15), paddingHorizontal: scale(15) }}>

         <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end',  }}>

      <TouchableOpacity activeOpacity={0.7}  >
        <View style={styles.btn3}>
          <Text style={{ fontSize: scale(10), alignItems: 'center', fontWeight: 'bold', color: '#f17a28' }}>2 of 3 </Text>
        </View>
      </TouchableOpacity>

    </View>


     




  


<Text style={{marginLeft:scale(6), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(10), marginTop:scale(15)}}>State</Text>
<TextInput
placeholder='Enter your state..'
style={ styles.input}
 onChangeText={text => setState(text)}
  value={state}
/>



<Text style={{marginLeft:scale(6), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(10), marginTop:scale(20)}}>City</Text>

<TextInput
placeholder='Enter your city..'
style={ styles.input}
 onChangeText={text => setCity(text)}
  value={city}
/>



<Text style={{marginLeft:scale(6), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(10), marginTop:scale(20)}}>Street Adddress</Text>

<TextInput
placeholder='Enter your residential address..'
style={ styles.input}
 onChangeText={text => setStreetAddress(text)}
  value={streetAddress}
/>





             <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start',  }}>

      <TouchableOpacity activeOpacity={0.7} onPress={onPrevious} >
        <View style={styles.btnTrans}>
          <Text style={{ fontSize: scale(10), alignItems: 'center', fontWeight: 'bold', color: '#f17a28' }}>Previous </Text>
        </View>
      </TouchableOpacity>

    </View>



        <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop:scale(40)  }}>

      <TouchableOpacity activeOpacity={0.7} onPress={RegisterCarOwnerStep1} >
        <View style={styles.btn}>
     <Text style={{fontSize:scale(13), fontWeight:scale(700), color:'white'}}>  { loading ? <ActivityIndicator size="small" color="white" /> : 'Save & Continue'} </Text>
        </View>
      </TouchableOpacity>

    </View>
    


  </View>
);












const steps = [Step1, Step2,];
const CarOwnerProfileStep1 = () => {
  const navigation = useNavigation()

  const dispatch = useDispatch()
  const internetState = useNetInfo();

  const [currentStep, setCurrentStep] = useState(0);
  const CurrentStepComponent = steps[currentStep];


  const error = useSelector((state) => state.profile?.error)
  const message = useSelector((state) => state.profile?.message)
  const loading = useSelector((state) => state.profile?.loading)



  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)

  const [step, setStep] = useState(1);
  const totalSteps = 2;
  const [selectedImage, setSelectedImage] = useState('');




  const imageSource = selectedImage ? { uri: selectedImage } : placeholderImage;



  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [state, setState] = useState('')
  const [city, setCity] = useState('')
  const [streetAddress, setStreetAddress] = useState('')


  const [user, setUser] = useState('')




  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };






  const RemoveError = () => {
    dispatch(ClearError())


  }




  const Success = () => {

    if (message) {
      dispatch(ClearMessage())
      navigation.navigate('CarOwnerProfileStep2')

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
      topOffset: 70,
      onHide: () => RemoveError(),
    });
  }


  useEffect(() => {
    showErrorToast()
  }, [error])

















  // async function GetRole(){
  //   const value = await  AsyncStorage.getItem('accessToken')
  //      const decoded = jwtDecode(value);
  //      const Role = decoded?.role
  //      AsyncStorage.setItem('role', Role)

  //    //  console.log(Role)


  // }


  // useEffect(()=>{
  //   GetRole()

  // },[])










  const RegisterCarOwnerStep1 = (e) => {
    e.preventDefault()

    const data = { firstName, lastName, phoneNumber, state, city, streetAddress }

    if (internetState.isConnected === false) {
      Alert.alert(
        "No Internet Connection!",
        "Please check your Internet Connection.",
        [{ text: "Okay" }]
      );
    } else {
      dispatch(UpdateProfile(data))
    }





  }




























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


  // pick profile image function start

  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      console.log(result)

    } else {
      alert('You did not select any image.');
    }
  };

  // pick profile image function end


















































  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <StatusBar style='dark' />



      <View style={{zIndex:999}}>

          {error  ? <Toast /> : ""  }
      
                         {message ? <Toast /> : ""  }

      </View>
      
            

      <View style={{ height: scale(60) }}>




      
        <TouchableOpacity activeOpacity={0.7}>
          <Icon2 name="arrow-back" size={scale(25)} style={{ paddingHorizontal: scale(20), marginTop: scale(40) }} onPress={() => navigation.navigate('SelectUser')} />


        </TouchableOpacity>


              

        <View style={{ marginTop: scale(10) }}>

        
          <Text style={{ color: 'black', textAlign: 'center', fontWeight: 'bold', fontSize: scale(14) }}>Create Your Profile</Text>
          <Text style={{ color: 'gray', textAlign: 'center', fontSize: scale(11), marginTop: scale(8) }}>Let's get you started with your Profile</Text>




        </View>


      </View>


      <ScrollView showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false} style={{ marginTop: scale(60), }}>










        <CurrentStepComponent

          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          imageSource={imageSource}
          pickImageAsync={pickImageAsync}

          navigation={navigation}
          onNext={handleNext}
          onPrevious={handlePrevious}
          loading={loading}
          RegisterCarOwnerStep1={RegisterCarOwnerStep1}

          email={email}
          setEmail={setEmail}
          state={state}
          setState={setState}

          city={city}
          setCity={setCity}

          streetAddress={streetAddress}
          setStreetAddress={setStreetAddress}

          firstName={firstName}
          setFirstName={setFirstName}
          lastName={lastName}
          setLastName={setLastName}

          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}

        />









      </ScrollView>

      <View style={{ height: scale(37), backgroundColor: 'transparent' }}></View>

    </View>
  )
}



export default CarOwnerProfileStep1



const styles = StyleSheet.create({

  chipIcon: {
    color: 'whitesmoke'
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



  
  btn4: {
    height: scale(30),
    width: scale(80),
    backgroundColor: '#f17a28',
    marginTop: scale(80),
    borderRadius: 50,
    justifyContent: 'center',

    textAlign: 'center',
    alignItems: 'center'
    //elevation:5


  },


    
  btnTrans: {
    height: scale(30),
    width: scale(90),
    backgroundColor: 'Transparent',
    marginTop: scale(60),
    borderRadius:50,
    justifyContent: 'center',
    borderWidth:0.6,
    borderColor:'#f17a28',

    textAlign: 'center',
    alignItems: 'center'
    //elevation:5


  },



  btn: {
    height: scale(50),
    width: scale(280),
    backgroundColor: '#f17a28',
    marginTop: scale(55),
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 20,
  //  marginBottom: scale(20)


  },


  contentContainer: {
    paddingHorizontal: scale(10),
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop:50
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










})