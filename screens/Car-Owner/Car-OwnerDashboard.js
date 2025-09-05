import MenuDrawer from 'react-native-side-drawer';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import {
  View,
  Animated,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  Platform,
  Alert,
  Button,
  ImageBackground,
  Modal,
  ActivityIndicator,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  Dimensions,
  ScrollView,
  SafeAreaView,
  StyleSheet,
} from "react-native";

import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';
import Feather from "react-native-vector-icons/Feather";

import Icon from 'react-native-vector-icons/MaterialIcons';
import Icon6 from 'react-native-vector-icons/MaterialIcons';
import Icon3 from 'react-native-vector-icons/SimpleLineIcons';
import Icon4 from 'react-native-vector-icons/FontAwesome5';
import SelectDropdown from 'react-native-select-dropdown';
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';

import { GetUserVehicles } from "../../slice/InstantServiceSlice";
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import placeholderImage from "../../images/pw1.jpg";
import placeholderWorkImage from "../../images/gallery-import.png";
// import verifyBadgeImage from "../../images/verify.png";

import * as Location from 'expo-location';

import jwtDecode from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";

import MapView, { Marker } from 'react-native-maps';

import { scale, verticalScale } from 'react-native-size-matters';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import DateTimePicker from '@react-native-community/datetimepicker';

const { width } = Dimensions.get("window");







const CarOwnerDashboard = () => {

 const navigation = useNavigation();
  const internetState = useNetInfo();
  const dispatch = useDispatch();
  const mapRef = useRef(null);
  const sheetRef = useRef(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleDrawer = () => setDrawerOpen(!drawerOpen);

  useEffect(() => {
    dispatch(GetUserVehicles());
  }, [dispatch]);

  const slideAnim = useRef(new Animated.Value(-width * 0.75)).current;

  // Animate open/close of drawer
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: drawerOpen ? 0 : -width * 0.75,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [drawerOpen, slideAnim]);

  const menuItems = [
    { icon: "collections-bookmark", label: "Summary  Overview", moveTo: "CarOwnerDashboard" },
    { icon: "person", label: "Profile", moveTo: "CarOwnerProfile" },
    { icon: "settings", label: "Settings", moveTo: "CarOwnerSettings" },
    { icon: "help-outline", label: "FAQ", moveTo: "CarOwnerDashboard" },
    { icon: "help-center", label: "Help", moveTo: "CarOwnerDashboard" },
    { icon: "thumb-up", label: "Rate Us", moveTo: "CarOwnerDashboard" },
  ];

  const linePosition = useRef(new Animated.Value(-1)).current;
  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width);

  const [location, setLocation] = useState([]);
  const [addressText, setAddressText] = useState('');

  const [status, requestPermission] = Location.useBackgroundPermissions?.() || [null, () => {}];

  const [markers, setMarkers] = useState([]);

  useFocusEffect(
    useCallback(() => {
      RequestPermission();
    }, [])
  );

  async function RequestPermission() {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status === 'granted') {
      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);

      const [place] = await Location.reverseGeocodeAsync(loc.coords);

      const address = `${place.name || ''}, ${place.street || ''}, ${place.city || ''}`;
      setAddressText(address);

      setMarkers([
        {
          id: "1",
          coordinate: {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
          },
          title: address || "Current Location",
        },
      ]);

      // Animate map to location
      if (mapRef.current) {
        mapRef.current.animateToRegion(
          {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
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
  const handleSheetChange = useCallback((index) => { }, []);

  const CloseDrawer = () => {
    setDrawerOpen(false);
  };

  const Logout = () => {
    Alert.alert(
      "Log out",
      "Are you sure you want to Log out?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", onPress: () => navigation.navigate('Login') }
      ],
      { cancelable: false }
    );
  };


  return (




    <View style={{ flex: 1 }}>

      <StatusBar style='dark' />



            {drawerOpen && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={toggleDrawer}
        />
      )}

      <Animated.View style={[styles.drawer, { left: slideAnim }]}>
        {/* Drawer Header */}
        <View style={styles.drawerHeader}>
          <View>
            <Image source={placeholderImage} style={styles.profileImage} />
            {/* <Image source={verifyBadgeImage} style={{ position: 'absolute', right: 5, top: 2, width: 18, height: 18 }} /> */}
          </View>

          <TouchableOpacity activeOpacity={0.4} onPress={() => navigation.navigate('Profile')}>
            <View>
              <Text style={styles.profileName}>Blessing Ola Tamara</Text>
              <Text style={styles.profileSubtitle}>Car Owner</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Drawer Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() =>navigation.navigate(item.moveTo)
              }
            >
              <Icon name={item.icon} size={22} color="#fff" />
              <Text style={styles.menuText}>{item.label}</Text>
            </TouchableOpacity>
          ))}


            {/* Bottom Support Button */}
        <View style={styles.supportWrapper}>
          <TouchableOpacity style={styles.supportButton} onPress={ Logout}>
            <Icon name="logout" size={20} color="#fff" />
            <Text style={styles.supportText}>Log Out</Text>
          </TouchableOpacity>
        </View>
        </View>

      
      </Animated.View>







      <TouchableWithoutFeedback onPress={CloseDrawer}>

        <View style={{flex:1}}>



          
          {/* Overlay + Drawer */}




          <View style={{ position: 'absolute', zIndex: 999, }}>

            <View style={{ flexDirection: 'row', gap: scale(250), justifyContent: 'space-between', paddingHorizontal: scale(20), marginTop: scale(35) }}>

              <TouchableOpacity onPress={toggleDrawer}>
              <Icon name="menu" size={scale(20)}  backgroundColor='#f17a28' style={{ borderRadius: 50, color: 'white', padding: scale(5) }} />


              </TouchableOpacity>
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









        {/* </MenuDrawer> */}

    </View>
      </TouchableWithoutFeedback>











      <TouchableWithoutFeedback onPress={CloseDrawer}>

        <View>



          <View style={{ marginBottom: scale(50), gap: 20, flexDirection: 'row', justifyContent: 'space-evenly', }}>




            <View style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: scale(5), }} >
              <Icon name="home" size={scale(15)} color="#f17a28" />
              <Text style={{ fontSize: scale(10), fontWeight: 600, color: '#f17a28' }} >Home</Text>

            </View>



            <TouchableOpacity onPress={() => navigation.navigate('Services')}>
              <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5) }} >
                <Icon6 name="home-repair-service" size={scale(15)} color="gray" />
                <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Services</Text>

              </View>
            </TouchableOpacity>




             <TouchableOpacity onPress={()=>navigation.navigate('AllChat')}>
               <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5)  }}>
              <Icon6 name="chat" size={scale(15)} color="gray" />
              <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Chat</Text>

            </View>

             </TouchableOpacity>
           



            <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('CarOwnerProfile')}>
              <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5)  }}>
                <Icon6 name="person" size={scale(15)} color="gray" />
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
  overlay: {
    position: "absolute",
    top: 0, bottom: 0, left: 0, right: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 1,

  },
  drawer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: width * 0.75,
   // backgroundColor: "#1E1E2D",
     backgroundColor: "white",
   /// padding: 20,
    zIndex: 2,
  },
  drawerHeader: {
    flexDirection: "row",
    alignItems: "center",
  //  marginBottom: 30,
    marginTop:60,
    paddingHorizontal:20

  },
  profileImage: {
    width: 60, height: 60, borderRadius: 30, marginRight: 10,
  },
  profileName: { color: "#1E1E2D", fontWeight: "600", fontSize: 16 },
  profileSubtitle: { color: "#1E1E2D", fontSize: 12 },
  menuContainer: {  flex:1, backgroundColor:'#f17a28', marginTop:50, paddingVertical:20 },
  menuItem: {
    flexDirection: "row", alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal:20,
    
  },
  menuText: { color: "#fff", marginLeft: 15, fontSize: 14 },
   supportWrapper: {  paddingTop: 85, paddingHorizontal:20 },
  supportButton: { flexDirection: "row", alignItems: "center", marginBottom:60 },
  supportText: { color: "#fff", marginLeft: 10, fontSize: 14 },

  addressCard: {
    position: 'absolute',
    top: scale(90), 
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
  },

  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)'
  },

  modalView: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    width: scale(320),
    height: scale(190),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: { backgroundColor: '#F194FF' },
  buttonClose: { backgroundColor: '#2196F3' },
  textStyle: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
  modalText: { marginBottom: 15 },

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
    fontWeight: '700',
    color: '#f17a28'
  },

  textColor2: {
    fontSize: scale(14),
    fontWeight: '700',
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
  },
  contentContainer: {
    flex: 1,
    padding: 14,
    zIndex: 1
  },

  // container1 removed duplicate earlier; keep only 'mapContainer'
  mapContainer: {
    flex: 1,
    position: 'absolute',
    bottom: 0,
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
    zIndex: 0,
  },

  itemContainer: {
    padding: 6,
    margin: 6
  },

  text: {
    color: "white",
    fontWeight: "600",
  },
});














// const styles = StyleSheet.create({



//   addressCard: {
//     position: 'absolute',
//     top: scale(90), // adjust if it overlaps menu
//     left: scale(20),
//     right: scale(20),
//     backgroundColor: 'white',
//     padding: scale(10),
//     borderRadius: scale(10),
//     elevation: 5,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.3,
//     shadowRadius: 4,
//     zIndex: 999,
//   },
//   addressText: {
//     color: '#333',
//     fontSize: scale(11),
//     fontWeight: '500',
//     textAlign: 'center',
//   },





//   LoadingContainer: {
//     width: 300,
//     height: 5,
//     backgroundColor: '#eee',
//     overflow: 'hidden',
//   },
//   line: {
//     height: '100%',
//     width: 100,
//     backgroundColor: '#f17a28',
//     // position: 'absolute',
//   },






//   centeredView: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.2)'
//   },




//   modalView: {
//     // margin: 20,
//     backgroundColor: 'white',
//     borderRadius: 20,
//     padding: 35,
//     width: scale(320),
//     height: scale(190),
//     // marginTop:scale(50),

//     justifyContent: 'center',

//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   button: {
//     borderRadius: 20,
//     padding: 10,
//     elevation: 2,
//   },
//   buttonOpen: {
//     backgroundColor: '#F194FF',
//   },
//   buttonClose: {
//     backgroundColor: '#2196F3',
//   },
//   textStyle: {
//     color: 'white',
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   modalText: {
//     marginBottom: 15,
//     // textAlign: 'center',
//   },









//   input: {
//     height: scale(58),
//     width: scale(300),
//     borderRadius: 10,
//     paddingLeft: 10,
//     borderColor: 'gray',
//     marginTop: scale(8),
//     borderWidth: 1,





//   },



//   placeholderWorkImage: {
//     width: scale(20),
//     height: scale(20)

//   },



//   workImage: {
//     width: scale(55),
//     height: scale(55),
//     resizeMode: 'cover',


//   },

//   dropdownButtonStyle: {
//     width: scale(300),
//     justifyContent: 'center',
//     textAlign: 'center',
//     height: scale(40),
//     borderRadius: 10,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: scale(12),
//     marginTop: scale(-4),
//     borderWidth: 0.2,
//     backgroundColor: 'white',
//     elevation: 5,
//     borderColor: 'gray'
//   },
//   dropdownButtonTxtStyle: {
//     flex: 1,
//     fontSize: scale(10),
//     fontWeight: '400',
//     color: 'black',
//   },
//   dropdownButtonArrowStyle: {
//     fontSize: scale(20),
//   },
//   dropdownButtonIconStyle: {
//     fontSize: scale(20),
//     marginRight: 8,
//   },
//   dropdownMenuStyle: {
//     backgroundColor: '#E9ECEF',
//     borderRadius: 8,
//   },
//   dropdownItemStyle: {
//     width: '100%',
//     flexDirection: 'row',
//     paddingHorizontal: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingVertical: 8,
//   },
//   dropdownItemTxtStyle: {
//     flex: 1,
//     fontSize: 18,
//     fontWeight: '500',
//     color: '#151E26',
//   },
//   dropdownItemIconStyle: {
//     fontSize: 28,
//     marginRight: 8,
//   },




//   textColor1: {
//     fontSize: scale(14),
//     fontWeight: 700,
//     color: '#f17a28'


//   },

//   textColor2: {
//     fontSize: scale(14),
//     fontWeight: 700,
//     color: 'white'



//   },








//   btn: {
//     height: scale(45),
//     width: scale(230),
//     backgroundColor: 'transparent',
//     marginTop: scale(25),
//     borderRadius: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderColor: '#f17a28',
//     borderWidth: 1,



//   },


//   btn2: {
//     height: scale(45),
//     color: 'white',
//     width: scale(230),
//     backgroundColor: '#f17a28',
//     marginTop: scale(40),
//     borderRadius: 50,
//     justifyContent: 'center',
//     alignItems: 'center'


//   },







//   buttons: {
//     height: scale(40),
//     width: scale(150),
//     backgroundColor: 'transparent',
//     marginTop: scale(25),
//     borderRadius: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderColor: '#f17a28',
//     borderWidth: 1,



//   },


//   buttons2: {
//     height: scale(40),
//     color: 'white',
//     width: scale(150),
//     backgroundColor: '#f17a28',
//     marginTop: scale(25),
//     borderRadius: 10,
//     justifyContent: 'center',
//     alignItems: 'center'


//   },




//   container2: {
//     flex: 1,
//     // paddingTop: 200,

//   },
//   contentContainer: {
//     flex: 1,
//     padding: 14,
//     zIndex: 1
//     //  alignItems: 'center',
//   },



//   container1: {
//     flex: 1,

//   },
//   map: {
//     flex: 1
//   },


//   placeholderImage: {
//     width: scale(50),
//     height: scale(50),
//     borderRadius: 50
//   },


//   container: {
//     flex: 1,
//   },
//   animatedBox: {

//     backgroundColor: "white",
//     // height: '150%',
//     zIndex: 0,
//     //  marginTop:40

//   },

//   itemContainer: {
//     padding: 6,
//     margin: 6
//   },

//   text: {
//     color: "white",
//     fontWeight: "600",
//   },
//   container1: {
//     flex: 1,
//     position: 'absolute',
//     bottom: 0,
//   },



// });


export default CarOwnerDashboard