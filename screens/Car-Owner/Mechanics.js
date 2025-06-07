




import {React, useState, useRef, useEffect, useCallback, useMemo} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Animated, TouchableWithoutFeedback, Pressable, Platform, Alert,  Button, ImageBackground,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';


import { Stoploading, ClearMessage, ClearError, LoginUser} from "../../slice/SignUpSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';



import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";


import MapView, { Marker } from 'react-native-maps';

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";










const Mechanics = ()=>{

     const navigation = useNavigation();
      const internetState  = useNetInfo();
      const loggedInUser = AsyncStorage.getItem('role')
      const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
     const sheetRef = useRef(null);
     const options = ['Under 18', '35 - 44', '45 - 64', '65+'];
     const [selectedOption, setSelectedOption] = useState(null);



     const [markers, setMarkers] = useState([]);
     const mapRef = useRef(null);
   
     useEffect(() => {
       // Simulate fetching marker data
       const fetchMarkers = async () => {
         // Replace this with your actual data fetching logic
         await new Promise(resolve => setTimeout(resolve, 1000));
         setMarkers([
           { id: '1', coordinate: { latitude: 37.78825 , longitude: -122.4324 } },
           { id: '2', coordinate: { latitude: 35.7749, longitude: -122.4194 } },
           { id: '3', coordinate: { latitude: 40.48825, longitude: -122.4624 } },
         ]);
       };
   
       fetchMarkers();
     }, []);
   
     useEffect(() => {
       if (markers.length > 0 && mapRef.current) {
         mapRef.current.fitToSuppliedMarkers(
           markers.map(marker => marker.id),
           {
             animated: true,
             edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
           }
         );
       }
     }, [markers]);





     const handleCheck = (option) => {
        setSelectedOption(option === selectedOption ? null : option);
        navigation.navigate('MechanicDetails')
      };
  
  





    //  const markers = [
    //     {
    //         coordinate: { latitude: 6.5244, longitude: 3.3792 },
    //         title: 'Lagos',
    //         description: 'The largest city in Nigeria',
    //       },
    //       {
    //         coordinate: { latitude: 9.0765, longitude: 7.3986 },
    //         title: 'Abuja',
    //         description: 'The capital city of Nigeria',
    //       },
    //       {
    //        coordinate: { latitude: 12.0000, longitude: 8.5167 },
    //         title: 'Kano',
    //         description: 'A major city in northern Nigeria',
    //       },
    //   ]












  // variables
  const data = useMemo(
    () =>
      Array(50)
        .fill(0)
        .map((_, index) => `index-${index}`),
    []
  );
  const snapPoints = useMemo(() => ["39%", "50%", "90%"], []);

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
    






 
  

   
    
        const AgeCheckbox = ({ label, isChecked, onCheck }) => (
            <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
              <View style={{ justifyContent:'center' }}>
               <Icon2 name={ isChecked ? 'radio-button-checked' : 'radio-button-unchecked'} color={isChecked ?"#f17a28" : '#f17a28'} size={scale(20)} />
              </View>
            
            </TouchableOpacity>
          );
          







    return(




      <View style={{flex:1}}>
 <StatusBar style='dark'  />



        <View style={styles.container} >
       
            
     
         

          <View style={{ position:'absolute', zIndex:999,  }}>

            <TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate('CarOwnerDashbaord')}>
      

            <View style={{ flexDirection:'row', gap:scale(250), justifyContent:'space-between', paddingHorizontal:scale(20),  marginTop:scale(35)}}>
            <Icon4 name="arrow-left-long" size={scale(25)}  style={{borderRadius:50, color:'#f17a28', padding:scale(5)}}/>

            </View>
                      
            </TouchableOpacity>
         
          </View>


       
     <View style={styles.container}  >
      {/* <MapView style={styles.map}   /> */}



      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: 37.78825,
          longitude: -122.4324,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {markers.map(marker => (
          <Marker
            key={marker.id}
            identifier={marker.id}
            coordinate={marker.coordinate}
          />
        ))}
      </MapView>



       </View>
     






    
      <BottomSheet
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        onChange={handleSheetChange}    
      >


        <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>


        <ScrollView >
            <View  style={{width:screenWidth-40, alignSelf:'center', alignItems:'center',}}>



                
            {options.map((option) => (
    <TouchableOpacity activeOpacity={0.9}    key={option}  onPress={() => handleCheck(option)} >


            <View key={option} 
            style={{
                elevation:5,
                paddingHorizontal:scale(5),
                 marginTop:scale(10),
                 width:scale(325),
                  backgroundColor:'white',
                   height:scale(130),
                    borderColor: selectedOption === option ?'#f17a28' : "gray",
                     borderWidth:selectedOption === option ? 0.7 : 0.2,
                    //  justifyContent:'center',
                      flexDirection:'row',
                      alignItems:'center',
                      gap:10
                  
                      }}  onPress={() => handleCheck(option)} >



                            <View style={{ flexDirection:'row',   alignItems:'center', gap:scale(10)}} onPress={() => handleCheck(option)}>
                            <AgeCheckbox  key={option} label={option} isChecked={selectedOption === option} onCheck={()=>handleCheck(option)} />  

                            <Image source={require('../../images/image1.png')} style={{width:scale(80), height:scale(80)}} />



                          </View>
        
                   
<View>



                        <View  style={{flexDirection:'row', alignItems:'center', gap:scale(20) }}>
                            <Text style={{fontSize:scale(11), fontWeight:700}}>Jam Auto Repairs</Text>
                            <Icon2 name="call" size={scale(13)} style={{backgroundColor:'#f17a28', padding:scale(6), borderRadius:50, color:'white'}}/>
                            <Icon name="message" size={scale(13)} style={{backgroundColor:'#f17a28', padding:scale(6), borderRadius:50, color:'white'}}/>
                         
                        </View>


                        <View style={{marginTop:scale(15),  flexDirection:'row', alignItems:'center', gap:10 }}>
                            <Text style={{fontSize:scale(8),fontWeight:700}}>Engine Repair</Text>
                            <Text style={{fontSize:scale(8), fontWeight:700}}>Brake Services</Text>
                            <Text style={{fontSize:scale(8), fontWeight:700}}>Suspension and steering</Text>
                          
                        </View>



                        <View style={{marginTop:scale(20), gap:scale(20), justifyContent:'center', flexDirection:'row', alignItems:'center'}}>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}> <Icon2 color='#f17a28' name="location-pin" size={scale(11)}/> 18km</Text>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}> <Icon name="clock"  color='#f17a28' size={scale(11)}/> 17mins</Text>
                            <Text style={{fontWeight:600, fontSize:scale(10)  }}> <Icon2 name="star" color='#f17a28' size={scale(11)}/> 4.0</Text>
                        </View>

                        </View>
               
             </View>

             
             </TouchableOpacity>
                  
                ))}



            </View>

          






         </ScrollView>















       
        </BottomSheetScrollView>
    



      </BottomSheet>
     
   




   



  




       
      </View>
    

 

   <View>

  

    <View style={{marginBottom:scale(50), gap:20, flexDirection:'row', justifyContent:'space-evenly', }}>


      

      <View style={{justifyContent:'center', alignItems:'center', paddingVertical:scale(5),  }} >
      <Icon name="home" size={scale(15)} color="#f17a28"/>
      <Text style={{fontSize:scale(10), fontWeight:600, color:'#f17a28'}} >Home</Text>

      </View>



  
      <View style={{justifyContent:'center', alignItems:'center'}} onPress={() => setIsPressed(true)}>
      <Icon2 name="home-repair-service" size={scale(15)}   color="gray"/>
      <Text style={{fontSize:scale(10), fontWeight:600, color:'gray'}}>Services</Text>

      </View>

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

  

      </View>
    



      
    )
}







const styles = StyleSheet.create({









  container2: {
    flex: 1,
   // paddingTop: 200,
    
  },
  contentContainer: {
    flex: 1,
    padding: 14,
    zIndex:1,
  //  backgroundColor:'whitesmoke',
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


export default Mechanics