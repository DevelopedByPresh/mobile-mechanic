


import MenuDrawer from 'react-native-side-drawer'

import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import Openrouteservice from 'openrouteservice-js';
import polyline from '@mapbox/polyline';


import { View, Animated, TouchableWithoutFeedback, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/FontAwesome5'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';

import StepIndicator from 'react-native-step-indicator';


import { Stoploading, ClearMessage, ClearError, LoginUser } from "../../slice/SignUpSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import placeholderImage from "../../images/profile.png"
import placeholderWorkImage from "../../images/gallery-import.png"


import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";

import MapView, { Marker, Polyline, AnimatedRegion, Animated as AnimatedMapMarker } from 'react-native-maps';


import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import DateTimePicker from '@react-native-community/datetimepicker';
import * as Location from 'expo-location';




const stepIndicatorStyles = {
  stepIndicatorSize: 30,
  currentStepIndicatorSize: 40,
  separatorStrokeWidth: 3,
  currentStepStrokeWidth: 10,
  stepStrokeCurrentColor: '#fe7013',
  separatorFinishedColor: '#fe7013',
  separatorUnFinishedColor: '#aaaaaa',
  stepIndicatorFinishedColor: '#fe7013',
  stepIndicatorUnFinishedColor: '#aaaaaa',
  stepIndicatorCurrentColor: '#fe7013',
  stepIndicatorLabelFontSize: 15,
  currentStepIndicatorLabelFontSize: 15,
  stepIndicatorLabelCurrentColor: '#000000',
  stepIndicatorLabelFinishedColor: '#ffffff',
  stepIndicatorLabelUnFinishedColor: 'rgba(255,255,255,0.5)',
  labelColor: '#666666',
  labelSize: 12,
  currentStepLabelColor: '#fe7013',
};









const RequestService = ({ route }) => {

  const item = route.params
  const key = 'eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjI0ZmNhMDE4ZDI4YTRlNjJhZjY1MDMxN2U5NTYyMDFkIiwiaCI6Im11cm11cjY0In0='


  const mapRef = useRef(null);

  const navigation = useNavigation();
  const internetState = useNetInfo();

  const loggedInUser = AsyncStorage.getItem('role')

  const [modalVisible, setModalVisible] = useState(false);
  const linePosition = useRef(new Animated.Value(-1)).current;
  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)


  const [openDrawer, setDrawerOpen] = useState(false)
  const [active, setActive] = useState(false)
  const [active2, setActive2] = useState(false)
  const [animateCar, setAnimateCar] = useState(false);


  const [isPressed, setIsPressed] = useState(false);
  const sheetRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [markers, setMarkers] = useState([]);


  const [location, setLocation] = useState(null)

  const ors = useMemo(() => new Openrouteservice.Directions({ api_key: `${key}` }), []);
  const [routeCoords, setRouteCoords] = useState([]);


  const datas = ['Request Accepted', 'Mechanic in Motion', 'Mechanic has Arrived']



  const carMarkerRef = useRef(null);
const [carCoord, setCarCoord] = useState(
  new AnimatedRegion({
    latitude: item.location.coordinates[1], // mechanic's latitude
    longitude: item.location.coordinates[0], // mechanic's longitude
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  })
);



// useEffect(() => {
//   if (!location?.coords || !item?.location?.coordinates) return;
//   if (!item?.location?.coordinates) return null;

//   const ownerCoordinate = {
//     latitude: location.coords.latitude,
//     longitude: location.coords.longitude,
//   };

//   const mechanicCoordinate = {
//     latitude: item.location.coordinates[1],
//     longitude: item.location.coordinates[0],
//   };

//   const distanceMoved = Math.abs(ownerCoordinate.latitude - carCoord.latitude._value) +
//                         Math.abs(ownerCoordinate.longitude - carCoord.longitude._value);

//   if (distanceMoved > 0.0001) {
//     carCoord.timing({
//       latitude: ownerCoordinate.latitude,
//       longitude: ownerCoordinate.longitude,
//       duration: 3000,
//       useNativeDriver: false,
//     }).start();
//   }
// }, [location, item]);



useEffect(() => {
  if (!animateCar || !location?.coords || !item?.location?.coordinates) return;

  const ownerCoordinate = {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };

  carCoord.timing({
    latitude: ownerCoordinate.latitude,
    longitude: ownerCoordinate.longitude,
    duration: 5000,
    useNativeDriver: false,
  }).start();
}, [animateCar, location, item]);











  useEffect(() => {
    if (!(location?.coords && item?.location?.coordinates)) return;
    if (!item?.location?.coordinates) return null;

const start = [
  parseFloat(item.location.coordinates[0]), // mechanic longitude
  parseFloat(item.location.coordinates[1]), // mechanic latitude
];
const end = [
  parseFloat(location.coords.longitude),    // car owner longitude
  parseFloat(location.coords.latitude),     // car owner latitude
];

  

    fetch('https://api.openrouteservice.org/v2/directions/driving-car/json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': key, // your key
      },
      body: JSON.stringify({
        coordinates: [start, end],
      }),
    })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) {
       
          return;
        }
        const encoded = data.routes[0]?.geometry;
        if (!encoded) {
          return;
        }
        // Decode and set route
        const points = polyline.decode(encoded);
        const coords = points.map(([lat, lng]) => ({ latitude: lat, longitude: lng }));
        setRouteCoords(coords);
       if (mapRef.current && coords.length > 1) {
  mapRef.current.fitToCoordinates(coords, {
    edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
    animated: true,
  });
}
      })
      .catch(err => {
      });
  }, [location, item]);













  useEffect(() => {
    let locationSubscription;

    const startLocationTracking = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Permission Denied", "Location permission is required.");
        return;
      }

      locationSubscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000, // every 5 seconds
          distanceInterval: 10, // or every 10 meters
        },
        (newLocation) => {
          setLocation(newLocation);
        }
      );
    };

    startLocationTracking();

    return () => {
      if (locationSubscription) {
        locationSubscription.remove(); // Cleanup when component unmounts
      }
    };
  }, []);












  const animation = Animated.loop(Animated.timing(linePosition, { toValue: 1, duration: 1200, useNativeDriver: false, }),)










  // variables
  const data = useMemo(
    () =>
      Array(50)
        .fill(0)
        .map((_, index) => `index-${index}`),
    []
  );
  const snapPoints = useMemo(() => ["45%", "45%", "75%"], []);

  // callbacks
  const handleSheetChange = useCallback((index) => {

  }, []);






  useEffect(() => {

    animation.start()

  }, [])





  const Activebtn2 = () => {
    setActive2(true)
    setModalVisible(true)
    animation.stop()



  }

  const Stop = () => {
    setModalVisible(!modalVisible)
    animation.stop()

    navigation.navigate('Cancellation')


  }

  const Continue = () => {
    animation.start()

    setModalVisible(!modalVisible)

  }



























  return (




    <View style={{ flex: 1 }}>

      <StatusBar style="dark" />




      <View style={{ position: 'absolute', zIndex: 999, }}>

        <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('Mechanics')}>
          <View style={{ flexDirection: 'row', gap: scale(250), justifyContent: 'space-between', paddingHorizontal: scale(20), marginTop: scale(35) }}>
            <Icon4 name="arrow-left-long" size={scale(25)} style={{ borderRadius: 50, color: '#f17a28', padding: scale(5) }} />

          </View>

        </TouchableOpacity>

      </View>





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
          <Marker
  coordinate={{
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  }}
  title="You"
  description="Your current location"
>
  <Icon5 name="user" size={scale(20)} color="#f17a28" />
</Marker>
          <Marker.Animated
            ref={carMarkerRef}
            coordinate={carCoord}
            anchor={{ x: 0.5, y: 0.5 }}
            flat={true}
          >
            
            <Text style={{fontSize:scale(35)}}>🚗</Text>
          </Marker.Animated>
          {markers.map(marker => (
            <Marker
              key={marker.id}
              identifier={marker.id}
              coordinate={marker.coordinate}
              title={marker.title}
              description={marker.description}
            />
          ))}

          {routeCoords.length > 0 && (
            <Polyline
              coordinates={routeCoords}
              strokeColor="#f17a28"
              strokeWidth={4}
            />
          )}
        </MapView>
      ) : (
        <View style={{ marginTop: scale(150) }}>
          <ActivityIndicator size="large" color="#f17a28" />
          <Text style={{ alignItems: 'center', textAlign: 'center', marginTop: scale(10) }}>updating Location, Please wait....</Text>
        </View>
      )}























      <BottomSheet
        ref={sheetRef}
        index={1}
        snapPoints={snapPoints}
        enableDynamicSizing
        onChange={handleSheetChange}
      >


        <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>


          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
              setModalVisible(!modalVisible);
            }}>
            <View style={styles.centeredView}>




              <View style={styles.modalView}>
                <Text style={{ marginTop: scale(-10) }}> <Icon2 name="cancel" size={scale(35)} color="#f17a28" /></Text>

                <Text style={{ fontWeight: 700, marginTop: scale(10) }}>Cancel Request</Text>
                <Text style={{ fontWeight: 300, fontSize: scale(9), marginTop: scale(4) }}>You May be delayed if you cancel the Service Request!</Text>


                <View style={{ display: 'flex', justifyContent: 'center', flexDirection: 'row', gap: 15, alignItems: 'center', alignSelf: 'center' }}>


                  <TouchableOpacity activeOpacity={0.7} onPress={Continue}>
                    <View style={{ height: scale(40), width: scale(120), backgroundColor: 'transparent', marginTop: scale(15), borderRadius: 10, justifyContent: 'center', alignItems: 'center', borderColor: '#f17a28', borderWidth: 1, }}>
                      <Text style={{ color: '#f17a28' }}>Back</Text>
                    </View>
                  </TouchableOpacity>


                  <TouchableOpacity activeOpacity={0.7} onPress={Stop} >
                    <View style={{ height: scale(40), width: scale(120), backgroundColor: 'transparent', marginTop: scale(15), borderRadius: 10, justifyContent: 'center', alignItems: 'center', borderColor: '#f17a28', borderWidth: 1, }}>
                      <Text style={{ color: '#f17a28' }}>Cancel</Text>
                    </View>
                  </TouchableOpacity>

                </View>
              </View>
            </View>
          </Modal>











          <View style={styles.LoadingContainer}>
            <Animated.View
              style={[
                styles.line,
                {
                  transform: [{
                    translateX: linePosition.interpolate({
                      inputRange: [-1, 1],
                      outputRange: ['-100%', '500%'],
                    })
                  }],
                },
              ]}
            />
          </View>


          <View style={{ paddingHorizontal: 10, }}>
            <Text style={{ fontSize: scale(12), marginTop: scale(15), fontWeight: 600 }}>Connecting to the Mechanic</Text>
            <Text style={{ fontSize: scale(10), fontWeight: 300, marginTop: scale(10) }}>The mechanic will be on the way immediately after accepting the request.</Text>
            <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', alignSelf: 'center' }}>




              <TouchableOpacity activeOpacity={0.9}  >


                <View
                  style={{
                    elevation: 8,
                    paddingHorizontal: scale(5),
                    marginTop: scale(20),
                    width: scale(310),
                    backgroundColor: 'white',
                    height: scale(130),
                    borderColor: '#f17a28',
                    borderWidth: 0.7,
                    //  justifyContent:'center',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10

                  }} >



                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(10) }} >
                    <Icon2 name='radio-button-checked' color="#f17a28" size={scale(20)} />
                    <Image source={{ uri: item?.profilePictureUri }} style={{ width: scale(60), height: scale(60), borderRadius: 10 }} />



                  </View>


                  <View>



                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(20) }}>
                      <Text style={{ fontSize: scale(11), fontWeight: 700 }}>{item?.firstName + " " + item?.lastName}</Text>
                      <Icon2 name="call" size={scale(13)} style={{ backgroundColor: '#f17a28', padding: scale(6), borderRadius: 50, color: 'white' }} />
                      <Icon name="message" size={scale(13)} style={{ backgroundColor: '#f17a28', padding: scale(6), borderRadius: 50, color: 'white' }} />

                    </View>


                    <View style={{ marginTop: scale(15), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <Text style={{ fontSize: scale(8), fontWeight: 700 }}>Engine Repair</Text>
                      <Text style={{ fontSize: scale(8), fontWeight: 700 }}>Brake Services</Text>
                      <Text style={{ fontSize: scale(8), fontWeight: 700 }}>Suspension and steering</Text>

                    </View>



                    <View style={{ marginTop: scale(20), gap: scale(20), justifyContent: 'center', flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontWeight: 600, fontSize: scale(10), textAlign: 'center' }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> {item?.distance}km</Text>
                      <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> {item?.travelTime}</Text>
                      <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 name="star" color='#f17a28' size={scale(11)} /> 4.0</Text>
                    </View>

                  </View>

                </View>


              </TouchableOpacity>






            </View>
          </View>



          <StepIndicator
            customStyles={stepIndicatorStyles}
            stepCount={3}
            direction="vertical"
            currentPosition={currentPage}
            labels={datas.map((item) => item)}
          />






          <View style={{ justifyContent: 'center', alignItems: 'center', }}>


            <TouchableOpacity activeOpacity={0.7} onPress={Activebtn2}>
              <View style={styles.btn}>
                <Text style={{ color: 'white', fontWeight: 500, fontSize: scale(13) }}>Cancel Request</Text>
              </View>
            </TouchableOpacity>
          </View>












        </BottomSheetScrollView>






      </BottomSheet>





      <View style={{ height: scale(40), backgroundColor: 'whitesmoke' }}></View>







    </View>





  )
}







const styles = StyleSheet.create({




  LoadingContainer: {
    width: 500,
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
    backgroundColor: 'rgba(0,0,0,0.4)'
  },



  modalView: {
    margin: 10,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    width: scale(300),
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







  btn: {
    height: scale(40),
    width: scale(250),
    backgroundColor: '#f17a28',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#f17a28',
    borderWidth: 1,
    marginBottom: scale(60)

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


export default RequestService