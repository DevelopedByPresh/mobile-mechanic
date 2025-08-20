


import MenuDrawer from 'react-native-side-drawer'

import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Animated, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"

import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome5'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';

import { GetUserVehicles, } from "../../slice/InstantServiceSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import placeholderImage from "../../images/pw1.jpg"
import placeholderWorkImage from "../../images/gallery-import.png"

import * as Location from 'expo-location';


import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";


import MapView, { Marker } from 'react-native-maps';

import { scale, verticalScale, } from 'react-native-size-matters'


import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import DateTimePicker from '@react-native-community/datetimepicker';
import { useFocusEffect } from '@react-navigation/native';










const CarOwnerDashboard = () => {

  const navigation = useNavigation();
  const internetState = useNetInfo();
  const dispatch = useDispatch()
  const mapRef = useRef(null);
  const sheetRef = useRef(null);




  useEffect(() => {
    dispatch(GetUserVehicles())
  }, [])









  const linePosition = useRef(new Animated.Value(-1)).current;
  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)


  const [openDrawer, setDrawerOpen] = useState(false)


  const [location, setLocation] = useState([])
  const [addressText, setAddressText] = useState('');

  const [status, requestPermission] = Location.useBackgroundPermissions();

  const [markers, setMarkers] = useState([]);




  useFocusEffect(
    useCallback(() => {
      RequestPermission();
    }, [])
  );




  async function RequestPermission() {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status === 'granted') {
      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);


      const [place] = await Location.reverseGeocodeAsync(location.coords);

      const address = `${place.name || ''}, ${place.street || ''}, ${place.city || ''}`;
      setAddressText(address);

      setMarkers([
        {
          id: "1",
          coordinate: {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          },
          title: address || "Current Location",
        },
      ]);

      // Animate map to location
      if (mapRef.current) {
        mapRef.current.animateToRegion(
          {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.005,
            longitudeDelta: 0.005,
          },
          1000
        );
      }

      return true;
    } else {
      Alert.alert(
        "Location permission denied!",
        "This app requires Location permission.",
        [{ text: "Okay" }]
      );
      return false;
    }
  }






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
















  const toggleDrawer = () => {
    setDrawerOpen(true)
  }



  const CloseDrawer = () => {
    setDrawerOpen(false)
  }


  const Logout = () => {

    Alert.alert(
      "Log out",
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


      <View style={styles.animatedBox}  >



        <View style={{ marginTop: scale(50), marginLeft: scale(30), }}>


          <View style={{ gap: 20, }}>



            <View style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 1, width: scale(50), height: scale(50), borderRadius: 50, borderColor: 'black' }}>
              <Image source={placeholderImage} style={styles.placeholderImage} />

            </View>

            <View >
              <Text style={{ color: 'black', fontSize: scale(13), fontWeight: 600 }}>Mike Posner Chadwick</Text>
              <Text style={{ color: 'black', fontSize: scale(11), color: '#f17a28', paddingVertical: scale(3), fontWeight: 600 }}>Car Owner</Text>


            </View>



          </View>


        </View>





        <View style={{ backgroundColor: '#f17a28', paddingHorizontal: scale(20), height: '100%', marginTop: scale(20) }}>

          <TouchableOpacity activeOpacity={0.5}>


            <View style={{ marginTop: scale(50), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Icon name="bookmark-box-multiple-outline" size={scale(15)} color='white' />
              <Text style={{ fontWeight: 700, color: 'white', fontSize: scale(13) }}> Summary  Overview</Text>

            </View>

          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.5}>

            <View style={{ marginTop: scale(25), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Icon name="checkbook" size={scale(15)} color='white' />
              <Text style={{ fontWeight: 600, color: 'white', fontSize: scale(13) }}> Earnings and Payments</Text>

            </View>

          </TouchableOpacity>


          <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('CarOwnerProfile')}>

            <View style={{ marginTop: scale(25), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Icon2 name="person" size={scale(15)} color='white' />
              <Text style={{ fontWeight: 600, color: 'white', fontSize: scale(13) }}>Profile</Text>

            </View>

          </TouchableOpacity>



          <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('CarOwnerSettings')}>

            <View style={{ marginTop: scale(25), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Icon2 name="settings" size={scale(15)} color='white' />
              <Text style={{ fontWeight: 600, color: 'white', fontSize: scale(13) }}>Settings</Text>

            </View>

          </TouchableOpacity>


          <TouchableOpacity activeOpacity={0.6}>
            <View style={{ marginTop: scale(25), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Icon4 name="question-circle" size={scale(15)} color='white' />
              <Text style={{ fontWeight: 600, color: 'white', fontSize: scale(13) }}>FAQ</Text>

            </View>

          </TouchableOpacity>



          <TouchableOpacity activeOpacity={0.6}>
            <View style={{ marginTop: scale(25), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Icon4 name="hands-helping" size={scale(15)} color='white' />
              <Text style={{ fontWeight: 600, color: 'white', fontSize: scale(13) }}>Help</Text>

            </View>

          </TouchableOpacity>




          <TouchableOpacity activeOpacity={0.6}>

            <View style={{ marginTop: scale(25), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Icon4 name="thumbs-up" size={scale(15)} color='white' />
              <Text style={{ fontWeight: 600, color: 'white', fontSize: scale(13) }}>Rate Us</Text>

            </View>


          </TouchableOpacity>




          <TouchableOpacity activeOpacity={0.5} onPress={Logout}>
            <View style={{ marginTop: scale(100), flexDirection: 'row', alignItems: 'center', gap: scale(10) }} >
              <Icon3 name="logout" size={15} color='white' />
              <Text style={{ fontWeight: 600, fontSize: scale(13), color: 'white' }} >Logout</Text>
            </View>
          </TouchableOpacity>

        </View>









      </View>
    );
  };


  return (




    <View style={{ flex: 1 }}>

      <StatusBar style='dark' />





      <TouchableWithoutFeedback onPress={CloseDrawer}>


        <MenuDrawer
          open={openDrawer}
          position={'left'}
          drawerContent={drawerContent()}
          drawerPercentage={scale(60)}
          animationTime={250}
          overlay={true}
          opacity={0.1}
        >


          <View style={{ position: 'absolute', zIndex: 999, }}>

            <View style={{ flexDirection: 'row', gap: scale(250), justifyContent: 'space-between', paddingHorizontal: scale(20), marginTop: scale(35) }}>
              <Icon name="menu" size={scale(20)} onPress={toggleDrawer} backgroundColor='#f17a28' style={{ borderRadius: 50, color: 'white', padding: scale(5) }} />
              <Icon name="bell-outline" size={scale(20)} backgroundColor='white' style={{ borderRadius: 50, color: '#f17a28', padding: scale(5) }} onPress={() => navigation.navigate('CarOwnerNotification')} />

            </View>

          </View>


          <TouchableWithoutFeedback onPress={CloseDrawer}>



            <View style={styles.container}  >

              {addressText !== '' && (
                <View style={styles.addressCard}>
                  <Text style={styles.addressText}>My Location : {addressText}</Text>
                </View>
              )}




              {location?.coords ? (
                <MapView
                  ref={mapRef}
                  style={styles.map}
                  initialRegion={{
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                  }}
                >
                  {markers.map(marker => (
                    <Marker
                      key={marker.id}
                      coordinate={marker.coordinate}
                      title={marker.title || "My Location"}
                    />
                  ))}
                </MapView>
              ) : (
                <View style={{ marginTop: scale(150) }}>
                  <ActivityIndicator size="large" color="#f17a28" />
                  <Text style={{ alignItems: 'center', textAlign: 'center', marginTop: scale(10) }}>Updating Location, Please wait....</Text>
                </View>
              )}



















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





              <View style={{ paddingHorizontal: 10, }}>
                <Text style={{ fontSize: scale(12), fontWeight: 600 }}>Choose Request Type</Text>
                <Text style={{ fontSize: scale(10), fontWeight: 300, marginTop: scale(10) }}>Select a request type Depending on the urgency of assistance needed</Text>
                <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', alignSelf: 'center' }}>




                  <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('InstantServices')}>
                    <View style={styles.btn2}>
                      <Text style={{ color: 'white', fontWeight: 500 }}>Instant Services</Text>
                    </View>
                  </TouchableOpacity>


                  <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('ScheduleServices')}>
                    <View style={styles.btn}>
                      <Text style={{ color: '#f17a28' }}>Schedule Services</Text>
                    </View>
                  </TouchableOpacity>

                </View>
              </View>














            </BottomSheetScrollView>




          </BottomSheet>









        </MenuDrawer>


      </TouchableWithoutFeedback>











      <TouchableWithoutFeedback onPress={CloseDrawer}>

        <View>



          <View style={{ marginBottom: scale(60), gap: 20, flexDirection: 'row', justifyContent: 'space-evenly', }}>




            <View style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: scale(5), }} >
              <Icon name="home" size={scale(15)} color="#f17a28" />
              <Text style={{ fontSize: scale(10), fontWeight: 600, color: '#f17a28' }} >Home</Text>

            </View>



            <TouchableOpacity onPress={() => navigation.navigate('Services')}>
              <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5) }} >
                <Icon2 name="home-repair-service" size={scale(15)} color="gray" />
                <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Services</Text>

              </View>
            </TouchableOpacity>




             <TouchableOpacity onPress={()=>navigation.navigate('AllChat')}>
               <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5)  }}>
              <Icon2 name="chat" size={scale(15)} color="gray" />
              <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Chat</Text>

            </View>

             </TouchableOpacity>
           



            <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('CarOwnerProfile')}>
              <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5)  }}>
                <Icon2 name="person" size={scale(15)} color="gray" />
                <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Profile</Text>

              </View>

            </TouchableOpacity>








          </View>


        </View>
      </TouchableWithoutFeedback>



    </View>





  )
}







const styles = StyleSheet.create({



  addressCard: {
    position: 'absolute',
    top: scale(90), // adjust if it overlaps menu
    left: scale(20),
    right: scale(20),
    backgroundColor: 'white',
    padding: scale(10),
    borderRadius: scale(10),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    zIndex: 999,
  },
  addressText: {
    color: '#333',
    fontSize: scale(11),
    fontWeight: '500',
    textAlign: 'center',
  },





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
    // margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    width: scale(320),
    height: scale(190),
    // marginTop:scale(50),

    justifyContent: 'center',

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
    width: scale(300),
    borderRadius: 10,
    paddingLeft: 10,
    borderColor: 'gray',
    marginTop: scale(8),
    borderWidth: 1,





  },



  placeholderWorkImage: {
    width: scale(20),
    height: scale(20)

  },



  workImage: {
    width: scale(55),
    height: scale(55),
    resizeMode: 'cover',


  },

  dropdownButtonStyle: {
    width: scale(300),
    justifyContent: 'center',
    textAlign: 'center',
    height: scale(40),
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
    fontSize: scale(14),
    fontWeight: 700,
    color: '#f17a28'


  },

  textColor2: {
    fontSize: scale(14),
    fontWeight: 700,
    color: 'white'



  },








  btn: {
    height: scale(45),
    width: scale(230),
    backgroundColor: 'transparent',
    marginTop: scale(25),
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#f17a28',
    borderWidth: 1,



  },


  btn2: {
    height: scale(45),
    color: 'white',
    width: scale(230),
    backgroundColor: '#f17a28',
    marginTop: scale(40),
    borderRadius: 50,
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
    height: scale(40),
    color: 'white',
    width: scale(150),
    backgroundColor: '#f17a28',
    marginTop: scale(25),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'


  },




  container2: {
    flex: 1,
    // paddingTop: 200,

  },
  contentContainer: {
    flex: 1,
    padding: 14,
    zIndex: 1
    //  alignItems: 'center',
  },



  container1: {
    flex: 1,

  },
  map: {
    flex: 1
  },


  placeholderImage: {
    width: scale(50),
    height: scale(50),
    borderRadius: 50
  },


  container: {
    flex: 1,
  },
  animatedBox: {

    backgroundColor: "white",
    // height: '150%',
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


export default CarOwnerDashboard