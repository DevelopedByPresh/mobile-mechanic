import {View,  Alert, Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"


import React, {useState, useEffect, useRef} from "react"

import { useNavigation} from '@react-navigation/native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import * as ImagePicker from 'expo-image-picker';
import placeholderImage from "../images/profile.png"
import placeholderWorkImage from "../images/gallery-import.png"
import SelectDropdown from 'react-native-select-dropdown'

import {  ClearMessage, ClearError,  UpdateProfile, } from "../slice/ProfileSlice"
import {  ClearCarOwnerMessage, ClearCarOwnerError, RegisterCarOwner,  } from "../slice/RegisterCarOwnerSlice"
import {  ClearMechanicMessage, ClearMechanicError,  RegisterMechanic,  } from "../slice/RegisterMechanicSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from "jwt-decode";
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";

 import { scale, verticalScale, moderateScale } from 'react-native-size-matters'

 import { StatusBar } from 'expo-status-bar';


 import Toast from 'react-native-toast-message';







const CreateProfile = ()=>{
    const navigation = useNavigation()

    const dispatch = useDispatch()
              const internetState  = useNetInfo();

    
            const error = useSelector((state)=>state.profile?.error)
            const message = useSelector((state)=>state.profile?.message)
            const loading = useSelector((state)=>state.profile?.loading)



             const MechanicError = useSelector((state)=>state.registerMechanic?.MechanicError)
            const MechanicMessage = useSelector((state)=>state.registerMechanic?.MechanicMessage)




            
             const CarOwnerError = useSelector((state)=>state.registerCarOwner?.CarOwnerError)
            const CarOwnerMessage = useSelector((state)=>state.registerCarOwner?.CarOwnerMessage)


         




            
  const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
  const [visible, setVisible] = useState(true)
  const [isSelected, setSelection] = useState(false);
  const [modalVisible, setModalVisible] = useState(true);
  const [modalVisible2, setModalVisible2] = useState(true);
  const [step, setStep] = useState(1);
  const totalSteps = 2;
  const [selectedImage, setSelectedImage] = useState('');
  const [workImages1, setWorkImages1] = useState('');
  const [workImages2, setWorkImages2] = useState('');
  const [workImages3, setWorkImages3] = useState('');
  const [workImages4, setWorkImages4] = useState('');
  const [workImages5, setWorkImages5] = useState('');
  const [pickedDocument, setPickedDocument] = useState(null);



  const imageSource = selectedImage ? { uri: selectedImage } : placeholderImage;
  const WorkImageSource1 = workImages1 ? { uri: workImages1 } : placeholderWorkImage;
  const WorkImageSource2 = workImages2 ? { uri: workImages2 } : placeholderWorkImage;
  const WorkImageSource3 = workImages3 ? { uri: workImages3 } : placeholderWorkImage;
  const WorkImageSource4 = workImages4 ? { uri: workImages4 } : placeholderWorkImage;
  const WorkImageSource5 = workImages5 ? { uri: workImages5 } : placeholderWorkImage;
  const pickedImage     = pickedDocument ? { uri: pickedDocument } : placeholderWorkImage;


  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [state, setState] = useState('')
  const [city, setCity] = useState('')
  const [streetAddress, setStreetAddress] = useState('')
  const [selectedItems, setSelectedItems] = useState([]);
  const [carBrand, setCarBrand] = useState([]);
  const [yearOfExperience, setYearOfExperience] = useState('')
  const [fileName, setFileName] = useState('');
  const [educationLevel, setEducationLevel] = useState('')
  const [companyAddress, setCompanyAddress] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [selectedItemObjects, setSelectedItemObjects] = useState([]);
  const [selectedItemCarBrand, setSelectedItemCarBrand] = useState([]);

  const [user, setUser] = useState('')






     const RemoveError = ()=>{
      dispatch(ClearError())
      dispatch(ClearCarOwnerError)
      dispatch(ClearMechanicError())

    }

   


    const Success = ()=>{
    
      if(message){
            dispatch(ClearMessage())
         setStep(prevStep => Math.min(prevStep + 1, totalSteps));
    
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
    
    


   
     const showErrorToast = () => {
       Toast.show({
         type: 'error',
         text1: '🚫   error',
         text2: error || MechanicError || CarOwnerError,
         position:'top',
         topOffset:60,
         onHide:()=>RemoveError(),
       });
     }
   
   
     useEffect(()=>{
      showErrorToast() 
     },[error,  MechanicError, CarOwnerError ])
   
   












  


  async function GetRole(){
    const value = await  AsyncStorage.getItem('accessToken')
       const decoded = jwtDecode(value);
       const Role = decoded?.role
       AsyncStorage.setItem('role', Role)

       console.log(Role)
     
     
  }


  useEffect(()=>{
    GetRole()

  },[])



  

    





  const educaion = ['Secondary School/Certificate', 'Graduate', 'Post-graduate', 'Vocational Arts Certificate', 'Other' ]


  const items = [
    { name: 'Engine Repair & Maintenance', id: 1},
    { name: 'Transmission Services', id: 2},
    { name: 'Brake Services', id: 3},
    { name: 'Suspension & Steering', id: 4},
    { name: 'Air Conditioning & Heating', id: 5},
    { name: 'Exhaust System Services', id: 6},
    { name: 'Tyre & Wheel Services', id: 7},
    { name: 'Body & Paint Services', id: 8},
    { name: 'Diagnostic Services', id: 9},
    { name: 'Glass & Windshield Repair', id: 10},
    { name: 'Routine Maintenance', id: 11},
    { name: 'Fuel System Services', id: 12},
    { name: 'Electrical System Services', id: 13},
    { name: 'Others', id: 14},
  ];

  const Year = [ 

    2000,2001,2002,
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



  
  const Vehicle = ['truck', 'van', 'suv', 'sedan','coupe','other' ];
  const list = ['1 - 3', '4 - 7', '8 - 11', '12 - 15','16 - 19','20 - 23', '24 - 27' ];




  
  const carBrandItems = [
    { name: 'Acura', id: 1},
    { name: 'Ford', id: 2},
    { name: 'Honda', id: 3},
    { name: 'Hyundia', id: 4},
    { name: 'KIA', id: 5},
    { name: 'Nissan', id: 6},
    { name: 'Lexus', id: 7},
    { name: 'Suzuki', id: 8},
    { name: 'Toyota', id: 9},
    { name: 'Volkswagen', id: 10},
    { name: 'Others', id: 11},
    { name: 'Audi', id: 12},
    { name: 'BMW', id: 13},
    { name: 'Cadillac', id: 14},
    { name: 'Chevrolet', id: 15},
    { name: 'GMC', id: 16},
    { name: 'Infiniti', id: 17},
    { name: 'Isuzu', id: 18},
    { name: 'Infiniti', id: 19},
    { name: 'Mazda', id: 20},
    { name: 'Mercedes Benz', id: 21},
    { name: 'Mitsubishi', id: 22},
    { name: 'Subaru', id: 23},
    { name: 'Tesla Motors', id: 24},
  ];

  

  const [vehicleData, setVehicleData] = useState([{ vehicleModel: "", type: "", manufactureYear:null }]);





  const handleAddInput = () => {
    setVehicleData([...vehicleData, { vehicleModel: "", type: "", manufactureYear:null }]);
 
  
  };




 // function for  multi-select services  start

  
  const renderSelectText = (selectedItems)=> {

    if(selectedItems.length > 0){

        const selectedValues = selectedItems.map((item) => item.name);
        setSelectedItemObjects(selectedValues)
         return selectedItemObjects.map((item) => item.name)

    }else{
        return 'Select services offered...';
    }

  }

   // function for  multi-select services  end


//   function for multi-select car brand start

  const renderSelectCar = (selectedItemCarBrand)=> {

    if(selectedItemCarBrand.length > 0){
         return selectedItemCarBrand.map((item) => item.name)


    }else{
        return 'Select Car Brand...';
    }
  }


//   const handleNext = () => {
//     setStep(prevStep => Math.min(prevStep + 1, totalSteps));
//   };


  //   function for multi-select car brand end



  
  const RegisterCarOwnerStep1 = (e)=>{
    e.preventDefault()

    const data = {firstName, lastName, phoneNumber, state, city, streetAddress}

    if (internetState.isConnected === false) {
        Alert.alert(
          "No Internet Connection!",
          "Please check your Internet Connection.",
          [{ text: "Okay" }]
        );
      }else{
        dispatch(UpdateProfile(data))
      }



    

  }


  const RegisterMechanicStep1 = (e)=>{
    e.preventDefault()

    const data = {firstName, lastName, phoneNumber, state, city, streetAddress}


    if (internetState.isConnected === false) {
        Alert.alert(
          "No Internet Connection!",
          "Please check your Internet Connection.",
          [{ text: "Okay" }]
        );
      }else{
        dispatch(UpdateProfile(data))
      }


    
    

  }





 // function to regsiter car owner step 2 start
  const RegisterCarOwnerStep2 = ()=>{

    if (internetState.isConnected === false) {
        Alert.alert(
          "No Internet Connection!",
          "Please check your Internet Connection.",
          [{ text: "Okay" }]
        );
      }else{
        dispatch(RegisterCarOwner(vehicleData))
      
      }

   

 

  }

  

 // function to regsiter car owner step 2 end








 //function to register mechanic step 2 start
  
const RegisterMechanicStep2 = ()=>{
    const carBrand = selectedItemCarBrand && selectedItemCarBrand.map((item)=>{
        return item.name
    })


    const offeredServices = selectedItemObjects && selectedItemObjects.map((item)=>{
        return item.name
    })

    const photos = [workImages1, workImages2, workImages3, workImages4, workImages5]
    const  certifications = pickedDocument


    const data = {companyName, companyAddress, photos,carBrand, offeredServices, yearOfExperience, certifications, educationLevel}

    if (internetState.isConnected === false) {
        Alert.alert(
          "No Internet Connection!",
          "Please check your Internet Connection.",
          [{ text: "Okay" }]
        );
      }else{
        dispatch(RegisterMechanic(data))

      }
   

    


 

}

//function to regsiter mechanic step 2 end







  const handleDeleteInput = (index) => {
    const newArray = [...vehicleData];
    newArray.splice(index, 1);
    setVehicleData(newArray);
 

  };




// pick document function start
  
  const pickDocument = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
  
      if (!result.canceled) {
        setPickedDocument(result.assets[0].uri);
        setFileName(result.assets[0].fileName)
        console.log(result)
       
      } else {
        alert('You did not select any image/document.');
      }
  };

//   pick document function stop






  async function GetData(){
    const value = await  AsyncStorage.getItem('LoginEmail')
    setEmail(value)
  }



  async function GetToken(){
    const value = await  AsyncStorage.getItem('accessToken')
       const decoded = jwtDecode(value);
       const userId = decoded?.userId
        AsyncStorage.setItem('userID', userId)
  }


  async function GetUser(){
    const value = await  AsyncStorage.getItem('user')
    setUser(value)
  }

  
  useEffect(()=>{
  GetData()
  GetToken()
  GetUser()
  },[])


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




// functions for image pick start


  
  const PickWorkeAsync1 = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
        setWorkImages1(result.assets[0].uri);
      console.log(result)
     
    } else {
      alert('You did not select any image.');
    }
  };



  const PickWorkeAsync2 = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
        setWorkImages2(result.assets[0].uri);
      console.log(result)
     
    } else {
      alert('You did not select any image.');
    }
  };




  const PickWorkeAsync3 = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
        setWorkImages3(result.assets[0].uri);
      console.log(result)
     
    } else {
      alert('You did not select any image.');
    }
  };


  const PickWorkeAsync4 = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
        setWorkImages4(result.assets[0].uri);
      console.log(result)
     
    } else {
      alert('You did not select any image.');
    }
  };




  const PickWorkeAsync5 = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
        setWorkImages5(result.assets[0].uri);
      console.log(result)
     
    } else {
      alert('You did not select any image.');
    }
  };


  
// functions for image pick start





 
 

  const renderStepIndicator = () => {
    const indicators = [];
    for (let i = 1; i <= totalSteps; i++) {
      indicators.push(
        <View key={i} style={styles.stepContainer}>
          <View style={[styles.stepIndicator, i <= step && styles.activeStep]}>
            <Text style={[styles.stepText, i <= step && styles.activeStepText]}>{i}</Text>
            {/* <Text  style={[styles.stepText, i <= step && styles.activeStepText]}>{completed  && i <= step ? <Icon name='check-circle' size={25}/> : `${i}`}</Text> */}
          </View>
          {i < totalSteps && <View style={[styles.line, i < step && styles.activeLine]} />}
        </View>
      );
    }
    return <View style={styles.indicatorContainer}>{indicators}</View>;
  };




















    const handleClick =()=>{
       dispatch(ClearError())
      

    }

    const handleClick2 =()=>{
       dispatch(ClearMessage())
       setStep(prevStep => Math.min(prevStep + 1, totalSteps));

       
   

  
   
   
  
}



const handleClickStep2 =()=>{
    dispatch(ClearMessage())
   // setStep(prevStep => Math.min(prevStep + 1, totalSteps));

     navigation.navigate('CarOwnerDashboard')
     AsyncStorage.setItem('registered','registered')
    
}
















    return(
        <View style={{flex:1, justifyContent:'center'}}>
             <StatusBar style='light'/>

             <View  style={{height:scale(90)}}>
                   <TouchableOpacity activeOpacity={0.7}>
                <Icon2 name="arrow-back" size={scale(25)} style={{paddingHorizontal:scale(20), marginTop:scale(20) }} onPress={()=>navigation.navigate('SelectUser')}/>


                     </TouchableOpacity>

                     <View style={{marginTop:scale(10)}}>
                       <Text style={{color:'black', textAlign:'center', fontWeight:'bold', fontSize:scale(14)}}>Create Your Profile</Text>
                    <Text style={{color:'gray', textAlign:'center', fontSize:scale(11), marginTop:scale(12)}}>Let's get you started with your Profile</Text>

                         {renderStepIndicator()}


                     </View>
                   

             </View>

            
            <ScrollView showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false} style={{flex:1, marginTop:scale(60), }}>

                

{/* 
                <View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth -40, alignSelf:'center'}}>


                    {renderStepIndicator()}
                    </View> */}


{step ===1 ?

<View>
          
 <Modal
                    animationType="slide"
                    transparent={true}
                    visible={ message ? modalVisible2 : !modalVisible2}
                   >
                    <View style={styles.centeredView2}>
                      <View style={styles.modalView}>
          
                      <Icon name='check-circle'  size={scale(20)} style={{ color:'green'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:scale(5)}}>Successful!</Text>
                        <Text style={styles.modalText}> {message }</Text>
          
                        <TouchableOpacity activeOpacity={0.7}  onPress={handleClick2}>
                      <View style={styles.btn3}>
                          <Text style={{fontSize:scale(15), fontWeight:400, color:'white'}}>Continue</Text>
                        </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal> 


          
          <Modal
                    animationType="slide"
                    transparent={true}
                    visible={ error  ? modalVisible : !modalVisible}
                   >
                    <View style={styles.centeredView}>
                      <View style={styles.modalView}>
          
                      <Icon2 name='error-outline'  size={scale(20)} style={{ color:'red'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:scale(5)}}>Failed!</Text>
                        <Text style={styles.modalText}> { error  }</Text>
                        {/* <Text style={styles.modalText}> { error === 'U' ? 'Unauthorized' : ""  }</Text> */}
                       
                      
                
          
                        <TouchableOpacity activeOpacity={0.7}  onPress={handleClick}>
                      <View style={styles.btn3}>
                          <Text style={{fontSize:scale(15), fontWeight:400, color:'white'}}>Dismiss</Text>
                        </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>
                  </View>
                  
                   : ""}








                   

{step ===2 ?

<View>
          
 <Modal
                    animationType="slide"
                    transparent={true}
                    visible={ message ? modalVisible2 : !modalVisible2}
                   >
                    <View style={styles.centeredView2}>
                      <View style={styles.modalView}>
          
                      <Icon name='check-circle'  size={scale(20)} style={{ color:'green'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:scale(5)}}>Successful!</Text>
                        <Text style={styles.modalText}> {message }</Text>
          
                        <TouchableOpacity activeOpacity={0.7}  onPress={handleClickStep2}>
                      <View style={styles.btn3}>
                          <Text style={{fontSize:scale(20), fontWeight:400, color:'white'}}>Continue</Text>
                        </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal> 


          
          <Modal
                    animationType="slide"
                    transparent={true}
                    visible={ error  ? modalVisible : !modalVisible}
                   >
                    <View style={styles.centeredView2}>
                      <View style={styles.modalView2}>
          
                      <Icon2 name='error-outline'  size={scale(20)} style={{ color:'red'}} />
                        <Text style={{fontSize:scale(15), fontWeight:'bold', color:'white', marginTop:5}}>Failed!</Text>
                        <Text style={styles.modalText}> { error  }</Text>
                       
                      
                
          
                        <TouchableOpacity activeOpacity={0.7}  onPress={handleClick}>
                      <View style={styles.btn3}>
                          <Text style={{fontSize:scale(15), fontWeight:400, color:'white'}}>Dismiss</Text>
                        </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>
                  </View>
                  
                   : ""}










{step === 1 &&
                    
<View style={{display:'flex', justifyContent:'center', alignItems:'center'}}>


<TouchableOpacity activeOpacity={0.8} onPress={pickImageAsync}>

               
<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:5, width:scale(60), height:scale(60), borderRadius:50, borderColor:'#f17a28'}}>
    <Image source={imageSource} style={selectedImage ? styles.realImage : styles.placeholderImage}/>

    <View  style={{backgroundColor:'gray', position:'absolute', left:scale(50), top:scale(20), justifyContent:'center', alignItems:'center',  marginTop:scale(10), width:scale(17), height:scale(17), borderRadius:50,}}>
    <Image source={require('../images/gallery.png')} style={{width:scale(13), height:scale(13), }}/>
    </View>
    

</View>
</TouchableOpacity>

</View>}

                 






       {/* General step 1 start  car-owner/mechanic        */}

<View style={styles.contentContainer}>
  {step === 1 && 




       <View style={{marginTop: scale(-40), justifyContent:'center',  width: screenWidth - 40, alignSelf:'center'  }}>


                  <Text style={{marginLeft:scale(6), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(10)}}>First Name</Text>

              <TextInput
              placeholder='Enter your first Name..'
              type="email"
              style={ styles.input}
             onChangeText={text => setFirstName(text)}
             value={firstName}
              />


<Text style={{marginLeft:scale(6), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(10), marginTop:scale(15)}}>Last Name</Text>

  <TextInput
   placeholder='Enter your Last name..'
    style={ styles.input}
    onChangeText={text => setLastName(text)}
     value={lastName}
/>



<Text style={{marginLeft:scale(6), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(10), marginTop:scale(15)}}>Email</Text>

<TextInput
placeholder='Enter email..'
style={ styles.input}
 onChangeText={text => setEmail(text)}
value={email}
readOnly
/>


<Text style={{marginLeft:scale(6), paddingVertical:scale(6), fontWeight:scale(400), fontSize:scale(10), marginTop:scale(15)}}>Phone Number</Text>

<TextInput
placeholder='Enter Phone number e.g. 08107724567'
style={ styles.input}
onChangeText={text => setPhoneNumber(text)}
value={phoneNumber}
/>



<Text style={{marginLeft:scale(10), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(10), marginTop:scale(15)}}>State</Text>
<TextInput
placeholder='Enter your state..'
style={ styles.input}
 onChangeText={text => setState(text)}
  value={state}
/>



<Text style={{marginLeft:scale(6), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(10), marginTop:scale(15)}}>City</Text>

<TextInput
placeholder='Enter your city..'
style={ styles.input}
 onChangeText={text => setCity(text)}
  value={city}
/>



<Text style={{marginLeft:scale(10), paddingVertical:scale(5), fontWeight:scale(400), fontSize:scale(10), marginTop:scale(15)}}>Street Adddress</Text>

<TextInput
placeholder='Enter your residential address..'
style={ styles.input}
 onChangeText={text => setStreetAddress(text)}
  value={streetAddress}
/>



{step ===1 &&  user ==='Car-owner' ? 
<View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth-40, alignSelf:'center'}}>

<TouchableOpacity onPress={RegisterCarOwnerStep1} activeOpacity={0.6} >
     <View style={styles.btn}>
                    <Text style={{fontSize:scale(17), fontWeight:scale(700), color:'white'}}>  { loading ? <ActivityIndicator size="small" color="white" /> : 'Save & Continue'} </Text>
                  </View>
       </TouchableOpacity>
              </View>: ""}



              {step === 1 && user ==='Mechanic' ? 
<View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth-40, alignSelf:'center'}}>

<TouchableOpacity onPress={RegisterMechanicStep1} activeOpacity={0.6}  >
     <View style={styles.btn}>
     <Text style={{fontSize:scale(17), fontWeight:scale(400), color:'white'}}>  { loading ? <ActivityIndicator size="small" color="white" /> : 'Save & Continue'} </Text>
                  </View>
       </TouchableOpacity>
              </View>: ""}




              </View>
  }





{/*step 2 for car Owner start */}


  
  {step === 2 && user ==='Car-owner' ?

 <View style={{marginTop:-25}}>


 {vehicleData && vehicleData.map((item, index,) => (   

<View style={{paddingVertical:scale(20), width:screenWidth - 40, alignSelf:'center', justifyContent:'center', display:'flex' }} key={index} >







{vehicleData.length >1 ?

<View style={{ marginLeft:scale(15), marginTop:10}}>

<Text style={{fontWeight:'bold', fontSize:17, color:'#f17a28'}}> Car {index +1 }</Text>
</View> :""}
 



<Text style={{marginLeft:scale(9), paddingVertical:scale(10), fontWeight:scale(400), fontSize:scale(11), marginTop:scale(15)}}>Vehicle Make and Model</Text>

<TextInput
 name='vehicleModel'
placeholder='Eg Toyota Corolla..'
style={ styles.input}

onChangeText={(value, ) => {
    item.vehicleModel = value
    setVehicleData.vehicleModel = value
  }}

  value={vehicleData.vehicleModel}
/>





<View style={{}}>
<Text style={{marginLeft:scale(9), paddingVertical:scale(10), fontWeight:scale(400), fontSize:scale(11), marginTop:scale(10)}}>Year of Manufacture</Text>
<SelectDropdown
  name='manufactureYear'
  value={item.manufactureYear}
  data={Year}
  onSelect={(selectedItem,  index) => {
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
      <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#f17a28'})}}>
      
        <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
      </View>
    );
  }}
  showsVerticalScrollIndicator={false}
  dropdownStyle={styles.dropdownMenuStyle}
/>
</View>














<Text style={{marginLeft:scale(9), paddingVertical:scale(10), fontWeight:scale(400), fontSize:scale(11), marginTop:scale(15)}}>Vehicle Type</Text>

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
      <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#f17a28'})}}>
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




{ vehicleData?.length > 1 && (
<TouchableOpacity activeOpacity={0.8} onPress={handleDeleteInput}>
<Text style={{position:'absolute', right:17, top:-10, fontWeight:700, fontSize:scale(14), color:'#f17a28'}}>Delete Car</Text>

</TouchableOpacity>
   )}


</View> : ""
  
 

}


</View>


 {/* General step 1 end   car-owner/mechanic        */}




{step ===2 &&  user ==='Car-owner' ?
<View style={{display:'flex', justifyContent:'center', alignItems:'center'}}>



{vehicleData?.length > 0 && (


<TouchableOpacity activeOpacity={0.8} onPress={handleAddInput}>
<Text style={{ fontWeight:700, fontSize:scale(14), marginTop:30, color:'#f17a28',}}>Add Another Car</Text>

</TouchableOpacity>

)}





<TouchableOpacity onPress={RegisterCarOwnerStep2}  activeOpacity={0.6} >
     <View style={styles.btn}>
                    <Text style={{fontSize:scale(17), fontWeight:400, color:'white'}}> { loading ? <ActivityIndicator size="small" color="white" /> : 'Save & Continue'} </Text>
                  </View>
       </TouchableOpacity>

</View> : ""


}




{/*step 2 for car Owner end */}











{/*step 2 for mechanic start */}



{step === 2 && user ==='Mechanic' ?


<View style={{marginTop:-25}}>

<View style={{paddingVertical:scale(10), width:screenWidth-40, alignSelf:'center'}} >





<Text style={{marginLeft:scale(5), fontWeight:scale(300), fontSize:scale(10), paddingVertical:scale(5)}}>Company Name</Text>

<TextInput

placeholder='Eg Jan Auto repairs..'
style={ styles.input}
onChangeText={text => setCompanyName(text)}
 value={companyName}
/>

<Text style={{marginLeft:scale(5), fontWeight:scale(300), marginTop:scale(13), fontSize:scale(10), paddingVertical:scale(5)}}>Company Address</Text>
<TextInput

placeholder='Eg 24 awolowo street, Balogun bus stop Ikeja..'
style={ styles.input}
onChangeText={text => setCompanyAddress(text)}

 value={companyAddress}
/>
<Text style={{marginLeft:scale(5), fontWeight:400, fontSize: scale(10), marginTop:scale(20)}}>Work Photos</Text>

<View style={{flexDirection:'row', alignItems:'center', justifyContent:'center',gap:17, paddingHorizontal:20, marginTop:scale(5), width:screenWidth-40, alignSelf:'center'}}>


<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync1}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource1} style={workImages1 ? styles.workImage : styles.placeholderWorkImage}/>

{workImages1 ?
   <Icon2 onPress={()=>setWorkImages1('')}  name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}
    

</View>
</TouchableOpacity>




<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync2}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource2} style={workImages2 ? styles.workImage : styles.placeholderWorkImage}/>

    {workImages2 ?
     <Icon2 onPress={()=>setWorkImages2('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}
    

    

</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync3}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1,marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource3} style={workImages3 ? styles.workImage : styles.placeholderWorkImage}/>
    {workImages3 ?
    <Icon2 onPress={()=>setWorkImages3('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}
    

    

</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync4}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource4} style={workImages4 ? styles.workImage : styles.placeholderWorkImage}/>

    {workImages4 ?
  <Icon2 onPress={()=>setWorkImages4('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}
    

    

</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync5}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource5} style={workImages5 ? styles.workImage : styles.placeholderWorkImage}/>

    {workImages5 ?
    <Icon2 onPress={()=>setWorkImages5('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}
    

    

</View>
</TouchableOpacity>



</View>
<Text style={{paddingHorizontal:scale(6), marginTop:scale(5), color:'gray', fontSize:scale(9)}}>Supports JPEG, JPG & PNG</Text>


<Text style={{marginLeft:scale(5), marginTop:scale(20), fontWeight:scale(300), fontSize:scale(10), paddingVertical:scale(10)}}>Services Offered</Text>


<View style={{paddingHorizontal:scale(10), marginTop:scale(-4), width:screenWidth-40,alignSelf:'center', alignItems:'center'}}>
        <SectionedMultiSelect
          items={items}
          IconRenderer={Icon2}
          uniqueKey="id"
       
          onSelectedItemsChange={setSelectedItems}
          selectedItems={selectedItems}
           onSelectedItemObjectsChange={setSelectedItemObjects}
          renderSelectText={renderSelectText}
          selectText="Choose the Services you offer..."
          searchPlaceholderText="Search Services..."
          modalAnimationType="slide"
          colors={{primary: '#c98422'}}

          styles={{
            backdrop: styles.multiSelectBackdrop,
            selectToggle: styles.multiSelectBox,
            chipContainer: styles.multiSelectChipContainer,
            chipText: styles.multiSelectChipText,
            backdrop: styles.multiSelectBackdrop,
            selectToggle: styles.multiSelectBox,
            chipIcon: styles.chipIcon
          }}
        />
      </View>







      <Text style={{marginLeft:scale(5), marginTop:scale(20), fontWeight:scale(300), fontSize:scale(10), paddingVertical:scale(10)}}>Car Brands</Text>


<View style={{paddingHorizontal:scale(10), marginTop:scale(-4), width:screenWidth-40,alignSelf:'center', alignItems:'center'}}>
        <SectionedMultiSelect
          items={carBrandItems}
          IconRenderer={Icon2}
          
          uniqueKey="id"
          onSelectedItemsChange={setCarBrand}
          selectedItems={carBrand}
           onSelectedItemObjectsChange={setSelectedItemCarBrand}
          renderSelectText={renderSelectCar}
          selectText="Choose Car Brands..."
          searchPlaceholderText="Search Services..."
          modalAnimationType="slide"
          colors={{primary: '#c98422'}}

          styles={{
            backdrop: styles.multiSelectBackdrop,
            selectToggle: styles.multiSelectBox,
            chipContainer: styles.multiSelectChipContainer,
            chipText: styles.multiSelectChipText,
            backdrop: styles.multiSelectBackdrop,
            selectToggle: styles.multiSelectBox,
            chipIcon: styles.chipIcon
          }}
        />
      </View>




      <Text style={{marginLeft:scale(5), marginTop:scale(20), fontWeight:scale(300), fontSize:scale(10), paddingVertical:scale(10)}}>Years of Experience</Text>
<View style={{paddingHorizontal:scale(10), marginTop:scale(-4), width:screenWidth-40,alignSelf:'center', alignItems:'center'}}>
      
<SelectDropdown
 // name='manufactureYear'
  value={yearOfExperience}
  data={list}
  onSelect={(selectedItem,  index) => {
    setYearOfExperience(selectedItem)
  }}
  renderButton={(selectedItem, isOpened) => {
    return (
      <View style={styles.dropdownButtonStyle}>
     
        <Text style={styles.dropdownButtonTxtStyle}>
          {(selectedItem && selectedItem) || 'Select Years of Experience...'}
        </Text>
        <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
      </View>
    );
  }}
  renderItem={(item, index, isSelected) => {
    return (
      <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#f17a28'})}}>
      
        <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
      </View>
    );
  }}
  showsVerticalScrollIndicator={false}
  dropdownStyle={styles.dropdownMenuStyle}
/>

</View>




<Text style={{marginLeft:scale(5), marginTop:scale(15), fontWeight:scale(300), fontSize:scale(10), paddingVertical:scale(10)}}>Certification</Text>
        <View style={{paddingHorizontal:scale(10), marginTop:scale(-8), width:screenWidth-40,alignSelf:'center', alignItems:'center'}}>
            
            {pickedDocument ? "" :
            <View>

           
        <TextInput
        readOnly
        placeholder= 'Upload your Certification'
        style={  styles.input2}
        />
        <Icon name='cloud-download' style={{position:'absolute', right:30, top:23}} size={25} onPress={pickDocument} /> 
        </View>}

{pickedDocument ?

        <View style={{borderWidth:0.2, flexDirection:'row', marginTop:10,  backgroundColor:'white', justifyContent:'space-between', alignItems:'center', width:385, height:80, marginLeft:13, borderRadius:10, elevation:20}}>

            <View style={{marginLeft:0}}>
                <Image source={pickedImage}  style={{width:100, height:80, borderRadius:5, resizeMode:'cover'}}/>
            </View>
            <View>
                <Text style={{fontSize:12}}>{fileName}</Text>
            </View>
            <View>
            <Icon2 name='cancel' onPress={()=>setPickedDocument('')}  size={30}  style={{marginRight:10}} />
            </View>

        </View>: ""}


       


       

        </View>











        <Text style={{marginLeft:scale(5), marginTop:scale(15), fontWeight:scale(300), fontSize:scale(10), paddingVertical:scale(10)}}>Educational Level</Text>

        <View style={{paddingHorizontal:scale(10), marginTop:scale(-4), width:screenWidth-40,alignSelf:'center', alignItems:'center'}}>
<SelectDropdown
  name='educationalLevel'
  value={educationLevel}
  data={educaion}
  onSelect={(selectedItem,  index) => {
    setEducationLevel(selectedItem)
   // console.log(selectedItem)
  }}
  renderButton={(selectedItem, isOpened) => {
    return (
      <View style={styles.dropdownButtonStyle}>
     
        <Text style={styles.dropdownButtonTxtStyle}>
          {(selectedItem && selectedItem) || 'Select Years of Experience...'}
        </Text>
        <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
      </View>
    );
  }}
  renderItem={(item, index, isSelected) => {
    return (
      <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#f17a28'})}}>
      
        <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
      </View>
    );
  }}
  showsVerticalScrollIndicator={false}
  dropdownStyle={styles.dropdownMenuStyle}
/>

</View>






<View style={{display:'flex', justifyContent:'center', alignItems:'center', width:screenWidth-40,alignSelf:'center', alignItems:'center'}}> 

 <TouchableOpacity   onPress={RegisterMechanicStep2} activeOpacity={0.6} >
     <View style={styles.btn}>
                    <Text style={{fontSize:scale(17), fontWeight:400, color:'white'}}> { loading ? <ActivityIndicator size="small" color="white" /> : 'Save & Continue'}</Text>
                  </View>
       </TouchableOpacity> 


 

</View>









</View>








 
 
 
</View> : ""
 


}



{/*step 2 for mechanic end */}




































<View style={styles.buttonContainer}>
</View>


           

            </ScrollView>
      
        </View>
    )
}



export default CreateProfile


 
const styles = StyleSheet.create({

    chipIcon:{
        color:'whitesmoke'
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
        width:395,
        marginLeft:5,
       // elevation:15
      },


    multiSelectChipContainer: {
        borderWidth: 0.2,
        backgroundColor: 'gray',
        borderRadius: 8,
        elevation:15,
        marginLeft:10,
       
       
      },
      multiSelectChipText: {
        color: 'whitesmoke',
        fontSize: 14.5
      },

    
    
    input: {
        height: scale(40),
       // margin: 12,
        padding: 10,
        borderRadius:10,
        width:scale(320),

        borderWidth: 0.6,
        backgroundColor:'#F2F3F5',
        elevation:15,
        borderColor:'gray'
     

      },


       
    input2: {
        height: 45,
        margin: 12,
        padding: 10,
        borderRadius:10,
        width:390,

        borderWidth: 0.2,
        backgroundColor:'#F2F3F5',
        elevation:15,
        borderColor:'gray'
     

      },

    dropdownButtonStyle: {
        width: scale(320),
        justifyContent:'center',
        textAlign:'center',
        height: 50,
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: scale(12),
        marginTop:scale(2),
        borderWidth: 0.2,
        backgroundColor:'#F2F3F5',
        elevation:10,
        borderColor:'gray'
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




    placeholderImage:{
        width:scale(30),
        height:scale(30)


    },

    placeholderWorkImage:{
        width:scale(20),
        height:scale(20)

    },


    realImage:{
        width:scale(60),
         height:scale(60), 
         resizeMode:'cover',
          borderRadius:scale(50)

    },


    workImage:{
        width:scale(50),
         height:scale(50), 
         resizeMode:'cover',
        

    },


       
    btn2:{
        height:scale(45),
        width:scale(50),
        backgroundColor:'#f17a28',
        marginTop:scale(25),
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center',
        elevation:20
        

    },



    btn3:{
        height:scale(40),
      
        width:scale(280),
        backgroundColor:'#3b3b3b',
        marginTop:scale(20),
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center',
        elevation:20
        
    
    },


    
    
    btn:{
        height:scale(50),
        width:scale(280),
        backgroundColor:'#f17a28',
        marginTop:scale(35),
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        elevation:20
        

    },

  indicatorContainer: {
    flexDirection: 'row',
    marginTop: scale(5),
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal:scale(10)
  },
  stepIndicator: {
    width: scale(20),
    height:scale(20),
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
    height:scale(2),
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
    marginTop:50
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
 backgroundColor:'rgba(0, 0, 0, 0.85)'
    
  },


  centeredView2: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
 backgroundColor:'rgba(0,0,0,0.4)'
    
  },

  

  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
 backgroundColor:'rgba(0,0,0,0.4)'
    
  },


  modalView2: {
    margin: 20,
    position:'absolute',
    bottom:-40,
    width:scale(440),
    height:scale(200),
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
    position:'absolute',
    bottom:-50,
    width:scale(440),
    height:scale(230),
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
    color:'white',
    
  },








})