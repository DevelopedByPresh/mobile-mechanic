
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Animated, InteractionManager, TouchableWithoutFeedback, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'


import { StatusBar } from 'expo-status-bar';


import { useSelector, useDispatch } from 'react-redux';
import * as Location from 'expo-location';




import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";


import MapView, { Marker, } from 'react-native-maps';

import { scale,  } from 'react-native-size-matters'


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




const useDurations = (mechanicsWithAddress, userLocation, key, setDurations) => {
  useEffect(() => {
    const fetchDurations = async () => {
      if (!userLocation || mechanicsWithAddress.length === 0) return;
      const locations = mechanicsWithAddress.map(m => [m.location.coordinates[0], m.location.coordinates[1]]);
      locations.push([userLocation.longitude, userLocation.latitude]);

      const body = {
        locations,
        destinations: [locations.length - 1],
        sources: locations.slice(0, -1).map((_, idx) => idx),
        metrics: ['distance', 'duration'],
        units: 'km'
      };

      try {
        const response = await fetch('https://api.openrouteservice.org/v2/matrix/driving-car', {
          method: 'POST',
          headers: {
            'Authorization': key,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(body),
        });

        const json = await response.json();
        const mapped = mechanicsWithAddress.map((m, idx) => {
          const distance = json.distances[idx]?.[0] ?? null;
          const duration = json.durations[idx]?.[0] ?? null;

          return {
            id: m._id,
            distance,
            durationText: duration !== null ? `${Math.round(duration / 60)} mins` : 'Calculating...',
          };
        });

        setDurations(mapped);
        if (!json?.distances || !json?.durations) {
          console.error("OpenRouteService response malformed:", JSON.stringify(json, null, 2));
        }

      } catch (e) {
        console.error("ORS fetch error", e);
      }
    };

    fetchDurations();
  }, [mechanicsWithAddress, userLocation, key, setDurations]);
};





const useMechanicsWithAddresses = (mechanics) => {
  const [mechanicsWithAddress, setMechanicsWithAddress] = useState([]);

  const reverseGeocode = useCallback(async (latitude, longitude, retries = 3) => {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'MyReactNativeApp/1.0 (chineduprecious47@gmail.com)',
          'Accept': 'application/json',
        }
      });

      if (!response.ok) {
        if (retries > 0 && (response.status === 429 || response.status >= 500)) {
          await new Promise(r => setTimeout(r, 1000));
          return reverseGeocode(latitude, longitude, retries - 1);
        }
        throw new Error(`Reverse geocode API error: ${response.status} ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Non-JSON response from reverse geocode API');
      }

      const data = await response.json();
      return data?.display_name || 'Address not found';

    } catch (error) {
      console.error('Reverse geocoding failed:', error);
      if (retries > 0) {
        await new Promise(r => setTimeout(r, 1000));
        return reverseGeocode(latitude, longitude, retries - 1);
      }
      return 'Address unavailable';
    }
  }, []);

  useEffect(() => {
    if (!mechanics || mechanics.length === 0) {
      setMechanicsWithAddress([]);
      return;
    }

    const fetchAddresses = async () => {
      const results = await Promise.all(
        mechanics.map(async (mechanic) => {
          const [longitude, latitude] = mechanic.location.coordinates;
          const address = await reverseGeocode(latitude, longitude);
          return {
            ...mechanic,
            address,
          };
        })
      );
      setMechanicsWithAddress(results);
    };

    fetchAddresses();
  }, [mechanics, reverseGeocode]);

  return mechanicsWithAddress;
};







const Mechanics = () => {

  const navigation = useNavigation();
  const internetState = useNetInfo();
  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)
  const sheetRef = useRef(null);
  const [selectedOption, setSelectedOption] = useState(null);

  const [mapReady, setMapReady] = useState(false);
  const [cardPositions, setCardPositions] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [durations, setDurations] = useState([]);
  const mechanicsWithAddress = useMechanicsWithAddresses(mechanics);

  const key = 'eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjI0ZmNhMDE4ZDI4YTRlNjJhZjY1MDMxN2U5NTYyMDFkIiwiaCI6Im11cm11cjY0In0='




  //  const mechanics = useSelector((state)=>state?.instant?.mechanics)
  const [markers, setMarkers] = useState([]);
  const mapRef = useRef(null);

  useDurations(mechanicsWithAddress, userLocation, key, setDurations);

  useEffect(() => {
    const fetchUserLocation = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          const { coords } = await Location.getCurrentPositionAsync({});
          setUserLocation({ latitude: coords.latitude, longitude: coords.longitude });
        }
      } catch (err) {
        console.error("Error fetching location", err);
      }
    };
    fetchUserLocation();
  }, []);





  useEffect(() => {
    if (mapReady && mechanicsWithAddress.length > 0 && mapRef.current) {
      const interaction = InteractionManager.runAfterInteractions(() => {
        const calculateCardPositions = async () => {
          const positions = await Promise.all(
            mechanicsWithAddress.map(async (m) => {
              try {
                const coordinate = {
                  latitude: m.location.coordinates[1],
                  longitude: m.location.coordinates[0],
                };
                const point = await mapRef.current.pointForCoordinate(coordinate);
                return { id: m._id, point };
              } catch (err) {
                console.warn("Failed to calculate point:", err);
                return null;
              }
            })
          );
          setCardPositions(positions.filter(Boolean));
        };

        calculateCardPositions();
      });

      return () => interaction?.cancel(); // cancel if unmounted or dependencies change
    }
  }, [mapReady, mechanicsWithAddress]);












  const reverseGeocode = useCallback(async (latitude, longitude, retries = 3) => {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'MyReactNativeApp/1.0 (chineduprecious47@gmail.com)',
          'Accept': 'application/json',
        }
      });

      if (!response.ok) {
        if (retries > 0 && (response.status === 429 || response.status >= 500)) {
          await new Promise(r => setTimeout(r, 1000));
          return reverseGeocode(latitude, longitude, retries - 1);
        }
        throw new Error(`Reverse geocode API error: ${response.status} ${response.statusText}`);
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Non-JSON response from reverse geocode API');
      }

      const data = await response.json();
      return data?.display_name || 'Address not found';

    } catch (error) {
      console.error('Reverse geocoding failed:', error);
      if (retries > 0) {
        await new Promise(r => setTimeout(r, 1000));
        return reverseGeocode(latitude, longitude, retries - 1);
      }
      return 'Address unavailable';
    }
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






  // const handleCheck = (option) => {
  //   setSelectedOption(option === selectedOption ? null : option);
  //   navigation.navigate('MechanicDetails', option)
  // };


  const handleCheck = useCallback((option) => {
    setSelectedOption(prev => (option === prev ? null : option));
    navigation.navigate('MechanicDetails', option);
  }, [navigation]);

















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





  const mergeMechanicsWithTime = (mechanics, durations) => {
    return mechanics.map(m => {
      const match = durations.find(d => d.id === m._id);
      return {
        ...m,
        travelTime: match?.durationText || 'Calculating...',
        distance: match?.distance?.toFixed(1) || '...',
      };
    });
  };

  const mechanicsWithTime = useMemo(() => mergeMechanicsWithTime(mechanicsWithAddress, durations), [mechanicsWithAddress, durations]);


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



          {cardPositions.map((card, index) => {
            const mechanic = mechanicsWithTime.find(m => m._id === card.id);
            if (!mechanic) return null;

            return (
              <View
                key={mechanic._id}
                style={[
                  styles.floatingCard,
                  {
                    top: card.point.y - 70 + index * 25,
                    left: card.point.x - 100,
                    zIndex: 5,

                  },
                ]}
              >
                <View style={styles.overlayCard}>
                  <Text style={styles.overlayText}>
                    {mechanic.firstName} {mechanic.lastName}
                  </Text>

                  <Text style={styles.overlayText}>
                    <Icon2 name="location-pin" color='#f17a28' /> {mechanic?.distance} km
                  </Text>

                  {mechanic.travelTime && (
                    <Text style={styles.overlayText}>
                      <Icon name="clock" color='#f17a28' size={scale(11)} /> {mechanic.travelTime}
                    </Text>
                  )}
                </View>
              </View>
            );
          })}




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
            {mechanicsWithTime && mechanicsWithTime.map((mechanic) => (
              <Marker
                key={mechanic._id}
                coordinate={{
                  latitude: mechanic.location.coordinates[1],
                  longitude: mechanic.location.coordinates[0],
                }}

              >

                <View style={{ justifyContent: 'center' }}>

                  <Icon4 name="wrench" size={30} color="#f17a28" />

                  {/* 
                   <View style={styles.addressCard} key={mechanic?._id}>
                    <Text style={styles.addressText}>Mechanic : {mechanic?.firstName} {mechanic?.lastName}</Text>
                    <Text style={styles.addressText}>Mechanic Address :  {mechanic?.address || 'Loading...'}</Text>
                     </View> */}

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
          style={{ zIndex: 20, }}
        >


          <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>



            <View style={{ marginBottom: scale(10), alignSelf: 'center', alignItems: 'center', }}>





              {mechanicsWithTime.length > 0 ? mechanicsWithTime.map((option) => (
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
                        <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)} />{option?.distance}km</Text>
                        <Text style={{ fontWeight: 600, fontSize: scale(10) }}> <Icon name="clock" color='#f17a28' size={scale(11)} /> {option?.travelTime}</Text>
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


  floatingCard: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 999,
  },

  overlayCard: {
    backgroundColor: 'white',
    padding: scale(10),
    borderRadius: scale(10),
    maxWidth: scale(200),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  overlayText: {
    color: '#333',
    fontSize: scale(11),
    fontWeight: '500',
    textAlign: 'center',
  },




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