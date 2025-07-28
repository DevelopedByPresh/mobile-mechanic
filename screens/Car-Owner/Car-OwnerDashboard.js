


import MenuDrawer from 'react-native-side-drawer'

import {React, useState, useRef, useEffect, useCallback, useMemo} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Animated, TouchableWithoutFeedback,   Keyboard,   KeyboardAvoidingView, Pressable, Platform, Alert,  Button, ImageBackground,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"

import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';

import {  ClearMessage, ClearError, loading, GetUserVehicles, RegisterInstantService} from "../../slice/ServiceRequestSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import placeholderImage from "../../images/profile.png"
import placeholderWorkImage from "../../images/gallery-import.png"

import * as Location from 'expo-location';


import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";


import MapView, {Marker} from 'react-native-maps';

import { scale, verticalScale,  } from 'react-native-size-matters'


import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import DateTimePicker from '@react-native-community/datetimepicker';









const CarOwnerDashbaord = ()=>{

    const navigation = useNavigation();
      const internetState  = useNetInfo();
      const dispatch = useDispatch()
       const mapRef = useRef(null);
        const sheetRef = useRef(null);




        useEffect(()=>{
          dispatch(GetUserVehicles())
        },[])




      const vehicles = useSelector((state)=>state?.instant?.vehicles)
      const loading= useSelector((state)=>state?.instant?.loading)
      const error= useSelector((state)=>state?.instant?.error)
      const message= useSelector((state)=>state?.instant?.message)




  


      
     const [modalVisible, setModalVisible] = useState(true);
      const linePosition = useRef(new Animated.Value(-1)).current; 
    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
     const [value, onChangeText] =useState('');
      const [workImages1, setWorkImages1] = useState('');
       const [workImages2, setWorkImages2] = useState('');
       const [workImages3, setWorkImages3] = useState('');
       const [workImages4, setWorkImages4] = useState('');
       const [workImages5, setWorkImages5] = useState('');
     
    const [openDrawer, setDrawerOpen] = useState(false)
         const [active, setActive] = useState(false)
            const [active2, setActive2] = useState(false)
            const [clicked, setClicked] = useState(false)
            const [clicked2, setClicked2] = useState(false)
            const [services, setServices] = useState('')
         
      const [location, setLocation] = useState({})
     const [status, requestPermission] = Location.useBackgroundPermissions();
           const [vehicleId, setVehicleId] = useState('')

           const [serviceType, setServiceType] = useState('')
             const [requiredError, setRequiredError] = useState('')


      const WorkImageSource1 = workImages1 ? { uri: workImages1 } : placeholderWorkImage;
      const WorkImageSource2 = workImages2 ? { uri: workImages2 } : placeholderWorkImage;
      const WorkImageSource3 = workImages3 ? { uri: workImages3 } : placeholderWorkImage;
      const WorkImageSource4 = workImages4 ? { uri: workImages4 } : placeholderWorkImage;
      const WorkImageSource5 = workImages5 ? { uri: workImages5 } : placeholderWorkImage;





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






  const RequestInstantService = async  ()=>{

    // if(value === '' || vehicleId === ''){
    //   setRequiredError('error occured')
    // }

       const userId = await AsyncStorage.getItem('userID')

   const data = {
  vehicleId:  vehicleId,
  serviceType: serviceType,
  description: value,
  userId:userId,
  photos: [
     WorkImageSource1?.uri ? WorkImageSource1.uri : "" ,
     WorkImageSource2?.uri ?  WorkImageSource2?.uri : "",
     WorkImageSource3?.uri ?  WorkImageSource3?.uri : "",
      WorkImageSource4?.uri ?  WorkImageSource4?.uri : "",
       WorkImageSource5?.uri ? WorkImageSource5?.uri : ""
      ],

      
  requestLocation: {
    type: "Point",
    coordinates: [location?.coords?.latitude, location?.coords?.longitude]
  }
}


console.log(data)
dispatch(RegisterInstantService(data))

 

  }



  const Proceed = ()=>{
          dispatch(ClearMessage())
          dispatch(ClearError())
          navigation.navigate('Mechanics')
          
    
  }

     

       








         
     async function RequestIOSPermission() {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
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
        return true;
      }




      useEffect(()=>{
      //  setModalVisible(false)
             RequestAndroidPermission();
              RequestIOSPermission();

                    // if (Platform.OS === 'android') {
                    //   RequestAndroidPermission();
                    //     } else if (Platform.OS === 'ios') {
                    //       RequestIOSPermission();
                    //     }

      },[])


            useEffect(()=>{
                AsyncStorage.getItem('lat')
                .then((value) => {
              const lat = JSON.parse(value);
              setLat(lat)
               });



           AsyncStorage.getItem('long')
            .then((value) => {
              const long = JSON.parse(value);
              setLong(long)
               });



  },[])





            
            
            
            
               
      
    


  






  
    const PickWorkeAsync1 = async () => {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
  
      if (!result.canceled) {
          setWorkImages1(result.assets[0].uri);
      
       
      } else {
        console.log('You did not select any image.');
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
     
       
      } else {
        console.log('You did not select any image.');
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
       
      } else {
        console.log('You did not select any image.');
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
        console.log('You did not select any image.');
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
       
      } else {
        console.log('You did not select any image.');
      }
    };
  












  // variables
  const data = useMemo(
    () =>
      Array(50)
        .fill(0)
        .map((_, index) => `index-${index}`),
    []
  );
  const snapPoints = useMemo(() => ["39%", "39%", "39%"], []);

  // callbacks
  const handleSheetChange = useCallback((index) => {
   
  }, []);


 
        //  useEffect(()=>{
        //       AsyncStorage.getItem('accessToken').then((value)=>{
        //         const decoded = jwtDecode(value);
    
        //         if (decoded.exp < Date.now() / 1000) {
        //           navigation.navigate('Login')
        //           }
        //       })
      
          
        //   },[])



    

        
  

 
  

      // const RequestInstantService =  async  ()=>{
  
      //  //  setModalVisible(true)

      //  //  RequestInstantService()

      //   //  Animated.loop(
      //   //   Animated.timing(linePosition, {
      //   //     toValue: 1, // Move to the end of the container
      //   //     duration: 1200,
      //   //     useNativeDriver: false, // Required for non-view properties
      //   //   }),
      //   // ).start();
      // }




      useEffect(()=>{


        if(requiredError){
             Animated.loop(
          Animated.timing(linePosition, {
            toValue: 1, // Move to the end of the container
            duration: 1200,
            useNativeDriver: false, // Required for non-view properties
          }),
        ).start();

        }
      

      },[requiredError])





   


      
   
        
    

    const toggleDrawer = () => {
      setDrawerOpen(true)
    }


    
    const CloseDrawer = () => {
      setDrawerOpen(false)
    }


    const Logout = ()=>{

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



 





   const drawerContent = () => {
        return (
  

          <View  style={styles.animatedBox}  >
            

           
             <View style={{marginTop:scale(55), marginLeft:scale(30)}}>


                <View style={{  gap:20}}>

              
                            
             <View style={{backgroundColor:'white', marginTop:scale(-10),  justifyContent:'center', alignItems:'center', borderWidth:1, width:scale(45), height:scale(45), borderRadius:50, borderColor:'black'}}>
                 <Image source={placeholderImage} style={styles.placeholderImage}/>
             
             </View>

             <View >
             <Text style={{color:'black', fontSize:scale(15), fontWeight:scale(900)}}>Mike Posner Chadwick</Text>
             <Text style={{color:'black', fontSize:scale(13), color:'#f17a28', paddingVertical:scale(3), fontWeight:scale(600)}}>Car Owner</Text>
         
             {/* <Text  style={{fontWeight:600}}><Icon name="star" size={scale(18)}  color='#f17a28' /> 4.0</Text> */}

             </View>

            

             </View>


             <View style={{width:scale(360), position:'absolute', right:scale(0), top:scale(130), height:scale(4), backgroundColor:'black'}}></View>


             <View style={{marginTop:scale(100), flexDirection:'row', alignItems:'center', gap:10}}>
             <Icon name="bookmark-box-multiple-outline" size={scale(15)}  color='black' />
             <Text style={{fontWeight:scale(700), color:'black', fontSize:scale(13)}}> Summary  Overview</Text>

             </View>


             <View style={{marginTop:12, flexDirection:'row', alignItems:'center', gap:10}}>
             <Icon name="checkbook" size={scale(15)}  color='black' />
             <Text style={{fontWeight:scale(600), color:'black', fontSize:scale(13)}}> Earnings and Payments</Text>

             </View>


             <View style={{marginTop:12, flexDirection:'row', alignItems:'center', gap:10}}>
             <Icon2 name="error-outline" size={scale(15)}  color='black' />
             <Text style={{fontWeight:scale(600), color:'black', fontSize:scale(13)}}> About</Text>

             </View>


             <View style={{width:scale(360), position:'absolute', right:scale(0), top:scale(300), height:scale(4), backgroundColor:'black'}}></View>

            <TouchableOpacity activeOpacity={0.5} onPress={Logout}>
             <View style={{ position:'absolute', top:scale(300), flexDirection:'row', alignItems:'center', gap:scale(10)}} onPress={Logout}>
             <Icon3 name="logout" size={20}  color='black' onPress={Logout}  />
             <Text style={{fontWeight:scale(500), fontSize:scale(17), color:'black'}} onPress={Logout}>Logout</Text>
             </View>
             </TouchableOpacity>







             </View>
           


          </View>
        );
      };


    return(




      <View style={{flex:1}}>

 <StatusBar style='dark'/>


 

 
    <TouchableWithoutFeedback onPress={CloseDrawer}>

    

        <View style={styles.container} onPress={()=>setDrawerOpen(false)}>
       
            
        <MenuDrawer
          open={openDrawer}
          position={'left'}
          drawerContent={drawerContent()}
          drawerPercentage={scale(65)}
          animationTime={250}
          overlay={true}
          opacity={0.1}
        >
         

          <View style={{ position:'absolute', zIndex:999,  }}>

            <View style={{ flexDirection:'row', gap:scale(250), justifyContent:'space-between', paddingHorizontal:scale(20),  marginTop:scale(35)}}>
            <Icon name="menu" size={scale(20)} onPress={toggleDrawer} backgroundColor='#f17a28' style={{borderRadius:50, color:'white', padding:scale(5)}}/>
            <Icon name="bell-outline" size={scale(20)} backgroundColor='white' style={{borderRadius:50, color:'#f17a28', padding:scale(5)}} onPress={()=>navigation.navigate('CarOwnerNotification')}/>

            </View>
         
          </View>


<TouchableWithoutFeedback onPress={CloseDrawer}>


                      
        <View style={styles.container}  >
        
       <MapView
        zoomEnabled={true}
        showsUserLocation={true}
         followUserLocation={true}
         showsTraffic={true}
         cameraZoomRange ={10}
         loadingEnabled={true}
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: 4.987656,
          longitude: 7.1199548 ,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
       <Marker coordinate = {{latitude: location?.coords?.latitude || 37.78825 , longitude: location?.coords?.longitude ||  -122.4324}}
         pinColor = {"#f17a28"} 
         title={"My Location"}
         description={"my current Location"}/>
      </MapView>
       </View>
       </TouchableWithoutFeedback>






       

     





    
      <BottomSheet
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        onChange={handleSheetChange}    
      >


        <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>



  

          <View style={{paddingHorizontal:10, }}>
          <Text style={{fontSize:scale(12), fontWeight:600}}>Choose Request Type</Text>
          <Text style={{fontSize:scale(10), fontWeight:300, marginTop:scale(10)}}>Select a request type Depending on the urgency of assistance needed</Text>
       <View style={{display:'flex', justifyContent:'center', alignItems:'center', alignSelf:'center'}}>
       
       
       
               
               <TouchableOpacity activeOpacity={0.7}  onPress={()=>navigation.navigate('InstantServices')}>
                   <View style={styles.btn2 }>
                       <Text style={{color:'white', fontWeight:500}}>Instant Services</Text>
                     </View>
                     </TouchableOpacity>
       
       
                     <TouchableOpacity activeOpacity={0.7}  onPress={()=> navigation.navigate('ScheduleServices') }>
                     <View style={styles.btn}>
                       <Text style={{color:'#f17a28'}}>Schedule Services</Text>
                     </View>
                     </TouchableOpacity>
       
                     </View>
                     </View> 













       
        </BottomSheetScrollView>
    



      </BottomSheet>
     
   





 
   
        </MenuDrawer> 



                    
      




       
      </View>

      </TouchableWithoutFeedback>
    

      <TouchableWithoutFeedback onPress={CloseDrawer}>

   <View>

  

    <View style={{marginBottom:scale(60), gap:20, flexDirection:'row', justifyContent:'space-evenly', }}>


      

      <View style={{justifyContent:'center', alignItems:'center', paddingVertical:scale(5),  }} >
      <Icon name="home" size={scale(15)} color="#f17a28"/>
      <Text style={{fontSize:scale(10), fontWeight:600, color:'#f17a28'}} >Home</Text>

      </View>



  <TouchableOpacity onPress={()=>navigation.navigate('Services')}>
      <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(5)}} >
      <Icon2 name="home-repair-service" size={scale(15)}   color="gray"/>
      <Text style={{fontSize:scale(10), fontWeight:600, color:'gray'}}>Services</Text>

      </View>
      </TouchableOpacity>





      <View style={{justifyContent:'center', alignItems:'center'}}>
      <Icon2 name="chat" size={scale(15)}  color="gray"/>
      <Text style={{fontSize:scale(10), fontWeight:600, color:'gray'}}>Chat</Text>

      </View>



      <View style={{justifyContent:'center', alignItems:'center'}}>
      <Icon2 name="person" size={scale(15)}  color="gray"/>
      <Text style={{fontSize:scale(10), fontWeight:600, color:'gray'}}>Profile</Text>

      </View>






    </View>

    
   </View>
   </TouchableWithoutFeedback>

  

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
     backgroundColor:'rgba(0,0,0,0.2)'
  },




  modalView: {
   // margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    width:scale(320),
    height:scale(190),
   // marginTop:scale(50),

    justifyContent:'center',
   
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








  
  input: {
    height: scale(58),
    width:scale(300),
    borderRadius:10,
    paddingLeft:10,
    borderColor:'gray',
    marginTop:scale(8),
    borderWidth:1,
  

    
 

  },



  placeholderWorkImage:{
    width:scale(20),
    height:scale(20)

},



    workImage:{
        width:scale(55),
         height:scale(55), 
         resizeMode:'cover',
        

    },

  dropdownButtonStyle: {
    width: scale(300),
    justifyContent:'center',
    textAlign:'center',
    height: scale(40),
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(12),
    marginTop:scale(-4),
    borderWidth: 0.2,
    backgroundColor:'white',
    elevation:5,
    borderColor:'gray'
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




  textColor1:{
    fontSize:scale(14),
    fontWeight:700,
     color:'#f17a28'


},

textColor2:{
    fontSize:scale(14),
    fontWeight:700,
     color:'white'



},








  btn:{
    height:scale(45),
    width:scale(230),
    backgroundColor:'transparent',
    marginTop:scale(25),
    borderRadius:50,
    justifyContent:'center',
    alignItems:'center',
    borderColor:'#f17a28',
    borderWidth:1,

    

},


btn2:{
    height:scale(45),
    color:'white',
    width:scale(230),
    backgroundColor:'#f17a28',
    marginTop:scale(40),
    borderRadius:50,
    justifyContent:'center',
    alignItems:'center'
    

},







buttons:{
  height:scale(40),
  width:scale(150),
  backgroundColor:'transparent',
  marginTop:scale(25),
  borderRadius:10,
  justifyContent:'center',
  alignItems:'center',
  borderColor:'#f17a28',
  borderWidth:1,

  

},


buttons2:{
  height:scale(40),
  color:'white',
  width:scale(150),
  backgroundColor:'#f17a28',
  marginTop:scale(25),
  borderRadius:10,
  justifyContent:'center',
  alignItems:'center'
  

},




  container2: {
    flex: 1,
   // paddingTop: 200,
    
  },
  contentContainer: {
    flex: 1,
    padding: 14,
    zIndex:1
  //  alignItems: 'center',
  },



  container1: {
    flex: 1,
  
  },
  map: {
 flex:1
  },


    placeholderImage:{
        width:30,
        height:30
    },


    container: {
         flex: 1,
      },
      animatedBox: {
     
        backgroundColor: "white",
        height:'150%',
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
        position:'absolute',
        bottom:0,
      },
    


});


export default CarOwnerDashbaord