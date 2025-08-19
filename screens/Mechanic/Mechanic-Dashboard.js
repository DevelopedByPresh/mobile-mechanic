


import MenuDrawer from 'react-native-side-drawer'

import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Animated, TouchableWithoutFeedback, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"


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
import placeholderImage from "../../images/pw1.jpg"
import placeholderWorkImage from "../../images/gallery-import.png"

import MapView, { Marker } from 'react-native-maps';


import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";



import { scale, verticalScale, } from 'react-native-size-matters'


import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import * as Location from 'expo-location';
import { useFocusEffect } from '@react-navigation/native';









const MechanicDashboard = () => {

  const navigation = useNavigation();
  const internetState = useNetInfo();

  const mapRef = useRef(null);

  const sheetRef = useRef(null);



  const [modalVisible, setModalVisible] = useState(false);
  const linePosition = useRef(new Animated.Value(-1)).current;
  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)


  const [onLine, setOnline] = useState(false)
  const [offLine, setOffLine] = useState(false)

  const [location, setLocation] = useState([])
  const [addressText, setAddressText] = useState('');
  const [markers, setMarkers] = useState([]);



  const [openDrawer, setDrawerOpen] = useState(false)

  useEffect(() => {
    setOffLine(true)
  }, [])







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










  // variables
  const data = useMemo(
    () =>
      Array(50)
        .fill(0)
        .map((_, index) => `index-${index}`),
    []
  );
  const snapPoints = useMemo(() => ["30%", "30%", "30%"], []);

  // callbacks
  const handleSheetChange = useCallback((index) => {

  }, []);



  const GoOnline = async () => {

    setOnline(true)
    setOffLine(false)

    Animated.loop(
      Animated.timing(linePosition, {
        toValue: 1, // Move to the end of the container
        duration: 1200,
        useNativeDriver: false, // Required for non-view properties
      }),
    ).start();
  }






  const GoOffLine = async () => {
    setModalVisible(true)


  }




  const StayOffLine = async () => {
    setOffLine(true)
    setOnline(false)
    setModalVisible(false)




    Animated.loop(
      Animated.timing(linePosition, {
        toValue: 1, // Move to the end of the container
        duration: 1200,
        useNativeDriver: false, // Required for non-view properties
      }),
    ).stop();

  }


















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



            <View style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 1, width: scale(60), height: scale(60), borderRadius: 50, borderColor: 'black' }}>
              <Image source={placeholderImage} style={styles.placeholderImage} />

            </View>

            <View >
              <Text style={{ color: 'black', fontSize: scale(13), fontWeight: 600 }}>Mike Posner Chadwick</Text>
              <Text style={{ color: 'black', fontSize: scale(11), color: '#f17a28', paddingVertical: scale(3), fontWeight: 600 }}>Mechanic</Text>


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


          <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('MechanicProfile')}>

            <View style={{ marginTop: scale(25), flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Icon2 name="person" size={scale(15)} color='white' />
              <Text style={{ fontWeight: 600, color: 'white', fontSize: scale(13) }}>Profile</Text>

            </View>

          </TouchableOpacity>



          <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('MechanicSettings')}>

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







      <View style={styles.container} onPress={() => setDrawerOpen(false)}>


        <MenuDrawer
          open={openDrawer}
          position={'left'}
          drawerContent={drawerContent()}
          drawerPercentage={scale(65)}
          animationTime={250}
          overlay={true}
          opacity={0.1}
        >


          <View style={{ position: 'absolute', zIndex: 999, }}>





            <SafeAreaView style={styles.centeredView}>
              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                  Alert.alert('Modal has been closed.');
                  setModalVisible(!modalVisible);
                }}>
                <View style={styles.centeredView}>
                  <View style={styles.modalView}>
                    <Text style={{ fontWeight: 700, fontSize: scale(15) }}>Go Offline?</Text>
                    <Text style={{ fontWeight: 400, fontSize: scale(11), marginTop: scale(5) }}>You will not Receive Request if you do this</Text>


                    <View>
                      <TouchableOpacity activeOpacity={0.7} onPress={StayOffLine}>
                        <View style={styles.onlineBtn}>
                          <Text style={{ color: 'white' }}>Go Offline</Text>
                        </View>
                      </TouchableOpacity>
                    </View>



                    <View>
                      <TouchableOpacity activeOpacity={0.7} onPress={() => setModalVisible(!modalVisible)}>
                        <View style={styles.offlineBtn}>
                          <Text style={{ color: '#f17a28', fontWeight: 500 }}>Stay online</Text>
                        </View>
                      </TouchableOpacity>
                    </View>








                    {/* <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={() => setModalVisible(!modalVisible)}>
                <Text style={styles.textStyle}>Hide Modal</Text>
              </Pressable> */}
                  </View>
                </View>
              </Modal>
              {/* <Pressable
          style={[styles.button, styles.buttonOpen]}
          onPress={() => setModalVisible(true)}>
          <Text style={styles.textStyle}>Show Modal</Text>
        </Pressable> */}
            </SafeAreaView>









            <View style={{ flexDirection: 'row', gap: onLine ? scale(30) : scale(250), alignItems: 'center', justifyContent: 'center', paddingHorizontal: scale(20), marginTop: scale(40) }}>


              <View>
                <Icon name="menu" size={scale(20)} onPress={toggleDrawer} backgroundColor='#f17a28' style={{ borderRadius: 50, color: 'white', padding: scale(5) }} />
              </View>





              {onLine &&

                <View>
                  <TouchableOpacity activeOpacity={0.7} onPress={GoOffLine}>
                    <View style={styles.btn}>
                      <Text style={styles.textColor2}>Go Offline</Text>
                    </View>
                  </TouchableOpacity>
                </View>}




              <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('MechanicNotification')}>
                <View >
                  <Icon name="bell-outline" size={scale(20)} backgroundColor='white' style={{ borderRadius: 50, color: '#f17a28', padding: scale(5) }} />
                </View>
              </TouchableOpacity>





            </View>

          </View>






          <TouchableWithoutFeedback onPress={CloseDrawer}>


            <View style={styles.container}>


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















              {offLine &&
                <View >
                  <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', alignSelf: 'center' }}>
                    <TouchableOpacity activeOpacity={0.7} onPress={GoOnline} >
                      <View style={styles.btn2}>
                        <Text style={styles.textColor2}>Go Online</Text>
                      </View>
                    </TouchableOpacity>

                    <Text style={{ fontSize: scale(11), fontWeight: 400, marginTop: scale(20) }}>Set your Availability to start Receiving Requests</Text>
                  </View>
                </View>}




              {onLine &&
                <View style={{ marginTop: scale(25), alignItems: 'center' }}>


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


                  <Text style={{ fontSize: scale(12), fontWeight: 400, marginTop: scale(20) }}>Waiting for Request</Text>
                </View>}




            </BottomSheetScrollView>
          </BottomSheet>
        </MenuDrawer>








      </View>


      <TouchableWithoutFeedback onPress={CloseDrawer}>

        <View>



          <View style={{ marginBottom: scale(60), gap: 20, backgroundColor: 'whitesmoke', flexDirection: 'row', justifyContent: 'space-evenly', }}>




            <View style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: scale(5), }} >
              <Icon name="home" size={scale(15)} color="#f17a28" />
              <Text style={{ fontSize: scale(10), fontWeight: 600, color: '#f17a28' }} >Home</Text>

            </View>



            <TouchableOpacity >
              <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5) }} >
                <Icon2 name="home-repair-service" size={scale(15)} color="gray" />
                <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Services</Text>

              </View>
            </TouchableOpacity>





            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Icon2 name="chat" size={scale(15)} color="gray" />
              <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Chat</Text>

            </View>


            <TouchableOpacity onPress={() => navigation.navigate('MechanicProfile')}>


              <View style={{ justifyContent: 'center', alignItems: 'center' }}>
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





  modalView: {
    marginTop: scale(-30),
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    width: scale(300),
    height: scale(220),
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
    textAlign: 'center',
  },





  LoadingContainer: {
    width: scale(400),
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


























  textColor1: {
    fontSize: scale(17),
    fontWeight: 700,
    color: '#f17a28'


  },

  textColor2: {
    fontSize: scale(13),
    fontWeight: 700,
    color: 'white'



  },








  onlineBtn: {
    height: scale(40),
    width: scale(240),
    backgroundColor: '#f17a28',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#f17a28',
    borderWidth: 1,
    marginTop: scale(20)



  },




  offlineBtn: {
    height: scale(40),
    marginTop: scale(15),
    width: scale(240),
    backgroundColor: 'transparent',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#f17a28',
    borderWidth: 1,



  },








  btn: {
    height: scale(40),
    width: scale(200),
    backgroundColor: 'red',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#f17a28',
    borderWidth: 1,



  },








  btn3: {
    height: scale(45),
    width: scale(200),
    backgroundColor: 'transparent',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'transparent',
    borderWidth: 1,



  },


  btn2: {
    height: scale(45),
    color: 'white',
    width: scale(250),
    backgroundColor: '#f17a28',
    marginTop: scale(25),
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
    width: scale(60),
    height: scale(60),
    borderRadius: 50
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


export default MechanicDashboard