
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Animated, TouchableWithoutFeedback, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';


import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';




import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";


import MapView, { Marker, Callout } from 'react-native-maps';

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";






const mechanics = [
  {
    _id: '1',
    firstName: 'John',
    lastName: 'Doe',
    location: {
      // Lagos coordinates around Ikeja
      coordinates: [3.3421, 6.6018],  // [longitude, latitude]
    },
    profilePictureUri: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    _id: '2',
    firstName: 'Mary',
    lastName: 'Smith',
    location: {
      // Lagos coordinates around Victoria Island
      coordinates: [3.4234, 6.4281],
    },
    profilePictureUri: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
  {
    _id: '3',
    firstName: 'James',
    lastName: 'Brown',
    location: {
      // Lagos coordinates around Lekki
      coordinates: [3.5250, 6.4525],
    },
    profilePictureUri: 'https://randomuser.me/api/portraits/men/3.jpg',
  },
];







const Mechanics = () => {

  const navigation = useNavigation();
  const internetState = useNetInfo();
  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)
  const sheetRef = useRef(null);
  const [selectedOption, setSelectedOption] = useState(null);

  const [mechanicsWithAddress, setMechanicsWithAddress] = useState([]);
  const [mapReady, setMapReady] = useState(false);



  //  const mechanics = useSelector((state)=>state?.instant?.mechanics)
  const [markers, setMarkers] = useState([]);
  const mapRef = useRef(null);



  const reverseGeocode = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
        {
          headers: {
            'User-Agent': 'ReactNativeApp/1.0 (your_email@example.com)' // replace with real info
          }
        }
      );
      const data = await response.json();
      return data?.display_name || 'Address not found';
    } catch (error) {
      console.error('Reverse geocoding failed:', error);
      return 'Error fetching address';
    }
  };


  useEffect(() => {
    const fetchAddresses = async () => {
      const updatedMechanics = await Promise.all(
        mechanics.map(async (m) => {
          const [lon, lat] = m.location.coordinates;
          const address = await reverseGeocode(lat, lon);
          return {
            ...m,
            address,
          };
        })
      );
      setMechanicsWithAddress(updatedMechanics);
    };

    fetchAddresses();
  }, []);






  useEffect(() => {
    if (!mechanicsWithAddress || mechanicsWithAddress.length === 0) return;

    const validMarkers = mechanicsWithAddress
      .filter(m => Array.isArray(m.location?.coordinates) && m.location.coordinates.length === 2)
      .map(m => ({
        id: m._id,
        coordinate: {
          latitude: m.location.coordinates[1],
          longitude: m.location.coordinates[0],
        },
        name: `${m.firstName} ${m.lastName}`,
        address: m.address || 'Address not available',
      }));

    setMarkers(validMarkers);
  }, [mechanicsWithAddress]);















  useEffect(() => {
    if (mapReady && markers.length > 0 && mapRef.current) {
      mapRef.current.fitToCoordinates(
        markers.map(m => m.coordinate),
        {
          edgePadding: { top: 100, right: 100, bottom: 170, left: 100 },
          animated: true,
        }
      );
    }
  }, [mapReady, markers]);






  const handleCheck = (option) => {
    setSelectedOption(option === selectedOption ? null : option);
    navigation.navigate('MechanicDetails', option)
  };

















  // variables
  const data = useMemo(
    () =>
      Array(50)
        .fill(0)
        .map((_, index) => `index-${index}`),
    []
  );
  const snapPoints = useMemo(() => ["40%", "40%", "90%"], []);

  // callbacks
  const handleSheetChange = useCallback((index) => {

  }, []);















  const AgeCheckbox = ({ label, isChecked, onCheck }) => (
    <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
      <View style={{ justifyContent: 'center' }}>
        <Icon2 name={isChecked ? 'radio-button-checked' : 'radio-button-unchecked'} color={isChecked ? "#f17a28" : '#f17a28'} size={scale(20)} />
      </View>

    </TouchableOpacity>
  );








  return (




    <View style={{ flex: 1 }}>
      <StatusBar style='dark' />



      <View style={styles.container} >





        <View style={{ position: 'absolute', zIndex: 999, }}>

          <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('InstantServices')}>


            <View style={{ flexDirection: 'row', gap: scale(250), justifyContent: 'space-between', paddingHorizontal: scale(20), marginTop: scale(35) }}>
              <Icon4 name="arrow-left-long" size={scale(25)} style={{ borderRadius: 50, color: '#f17a28', padding: scale(5) }} />

            </View>

          </TouchableOpacity>

        </View>



        <View style={styles.container}  >

          <MapView
            ref={mapRef}
            style={styles.map}
            onMapReady={() => setMapReady(true)}
            initialRegion={{
              latitude: 6.45,
              longitude: 3.4,
              latitudeDelta: 0.2,
              longitudeDelta: 0.2,
            }}
          >
            {mechanicsWithAddress.map((mechanic) => (
              <Marker
                key={mechanic._id}
                coordinate={{
                  latitude: mechanic.location.coordinates[1],
                  longitude: mechanic.location.coordinates[0],
                }}
                anchor={{ x: 0.5, y: 1 }} // Ensures the bottom center of the view aligns with the actual coordinate
                tracksViewChanges={false}
              >

                <View style={{ justifyContent: 'center' }}>

                  <Icon4 name="wrench" size={30} color="#f17a28" />

                  <View
                    style={{
                      backgroundColor: 'white',
                      paddingVertical: 10,
                      paddingHorizontal: 12,
                      borderRadius: 8,
                      borderColor: '#f17a28',
                      borderWidth: 1,
                      width: 220, // Make it wider so it's not tiny
                      marginBottom: 10,
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.3,
                      shadowRadius: 4,
                      elevation: 5,

                    }}
                  >
                    <Text style={{ fontWeight: 'bold', fontSize: 12, color: '#333', }}>
                      {mechanic.firstName} {mechanic.lastName}
                    </Text>
                    <Text style={{ fontSize: 10, color: '#666', marginTop: 2 }}>
                      {mechanic.address || 'Loading...'}
                    </Text>
                  </View>
                </View>
              </Marker>


            ))}
          </MapView>













        </View>








        <BottomSheet
          ref={sheetRef}
          index={0}
          snapPoints={snapPoints}
          enableDynamicSizing
          onChange={handleSheetChange}
        >


          <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>



            <View style={{ marginBottom: scale(10), alignSelf: 'center', alignItems: 'center', }}>





              {mechanicsWithAddress.length > 0 ? mechanicsWithAddress.map((option) => (
                <TouchableOpacity activeOpacity={0.9} key={option?._id} onPress={() => handleCheck(option)} >


                  <View key={option?._id}
                    style={{
                      elevation: 5,
                      paddingHorizontal: scale(5),
                      marginTop: scale(10),

                      maxWidth: 380,

                      width: scale(310),
                      backgroundColor: 'white',
                      height: scale(130),
                      borderColor: selectedOption === option ? '#f17a28' : "gray",
                      borderWidth: selectedOption === option ? 0.7 : 0.2,
                      //  justifyContent:'center',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 10

                    }} >


                    <TouchableOpacity activeOpacity={0.7} onPress={() => handleCheck(option)}>

                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: scale(10) }}>
                        <AgeCheckbox key={option?.id} label={option.firstName} isChecked={selectedOption === option} onCheck={() => handleCheck(option)} />
                        <Image source={{ uri: option?.profilePictureUri }} style={{ width: scale(60), height: scale(60), borderRadius: 10 }} />
                      </View>
                    </TouchableOpacity>




                    <View>



                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                        <Text style={{ fontSize: scale(11), fontWeight: 700 }}>{option?.firstName + " " + option.lastName}</Text>
                        <Icon2 name="call" size={scale(11)} style={{ backgroundColor: '#f17a28', padding: scale(6), borderRadius: 50, color: 'white' }} />
                        <Icon name="message" size={scale(11)} style={{ backgroundColor: '#f17a28', padding: scale(6), borderRadius: 50, color: 'white' }} />

                      </View>


                      <View style={{ marginTop: scale(15), flexDirection: 'row', alignItems: 'center', gap: 10, maxWidth: 100 }}>
                        <Text style={{ fontSize: scale(8), fontWeight: 700 }}>Engine Repair</Text>
                        <Text style={{ fontSize: scale(8), fontWeight: 700 }}>Brake Services</Text>
                        <Text style={{ fontSize: scale(8), fontWeight: 700 }}>Suspension and steering</Text>

                      </View>




                      <View style={{ marginTop: scale(10), gap: scale(20), justifyContent: 'center', flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} /> 18km</Text>
                        <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> 17mins</Text>
                        <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 name="star" color='#f17a28' size={scale(11)} /> 4.0</Text>
                      </View>
                      {/* <Text style={{ fontSize: scale(8), marginTop: scale(15), maxWidth:scale(170), flexDirection: 'row', justifyContent: 'center', alignItems:'center', fontWeight: 700 }}> Location : {option.address || 'Loading address...'}</Text> */}




                    </View>


                  </View>



                </TouchableOpacity>
              )) : <Text>Loading mechanics...</Text>}





            </View>

























          </BottomSheetScrollView>




        </BottomSheet>
















      </View>




      <View>




        <View style={{ height: scale(40), backgroundColor: 'white' }}></View>


      </View>



    </View>





  )
}







const styles = StyleSheet.create({



  calloutContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 10,
    borderColor: '#f17a28',
    borderWidth: 1,
    elevation: 5, // Android
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    maxWidth: Dimensions.get('window').width * 0.7,
  },


  calloutTitle: {
    fontSize: scale(10),
    fontWeight: 'bold',
    color: '#333',
  },

  calloutAddress: {
    fontSize: scale(9),
    color: '#555',
    marginTop: 4,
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


export default Mechanics