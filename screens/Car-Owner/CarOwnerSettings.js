

import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Image, Switch, TouchableWithoutFeedback, Pressable, Platform, Alert, Modal, ActivityIndicator, Text, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet, ImageBackground } from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome5'
import Icon5 from 'react-native-vector-icons/Octicons'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { MoreOrLess } from "@rntext/more-or-less";

import placeholderImage from "../../images/pw1.jpg"


import AsyncStorage from '@react-native-async-storage/async-storage';

import { StatusBar } from 'expo-status-bar';


import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'











const CarOwnerSettings = () => {

    const navigation = useNavigation();
    const internetState = useNetInfo();

    const loggedInUser = AsyncStorage.getItem('role')

        const [isEnabled, setIsEnabled] = useState(false);








 
 
      useEffect(() => {
        const loadSwitchState = async () => {
          try {
            const storedValue = await AsyncStorage.getItem('switchState');
            if (storedValue !== null) {
              setIsEnabled(JSON.parse(storedValue));
            }
          } catch (error) {
            console.error('Error loading switch state:', error);
          }
        };
        loadSwitchState();
      }, []);

      


      const toggleSwitch = async () => {
        const newValue = !isEnabled;
        setIsEnabled(newValue);
        try {
          await AsyncStorage.setItem('switchState', JSON.stringify(newValue));
        } catch (error) {
          console.error('Error saving switch state:', error);
        }
      };



   







 const Logout = () => {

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














    return (







        <View style={{ flex: 1, }}  >
            <StatusBar style='dark' />



            <View  style={{ height: scale(100), backgroundColor:'whitesmoke' }} >




                <View style={{ marginTop:scale(40), paddingHorizontal:scale(20) }}>

                    <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('CarOwnerDashboard')}>
                        <Icon2 name="arrow-back" size={scale(30)} style={{ color: 'black' }} />
                    </TouchableOpacity>


                    <View style={{position:'absolute', top:0, left:0, bottom:0, right:0, margin:'auto', alignItems:'center', justifyContent:'center'}}>
                     <Text style={{fontWeight:700, fontSize:scale(15)}}>Settings</Text>
                    </View>

                </View>





        

            </View>




      <ScrollView>



        <View style={{marginTop:scale(5), paddingHorizontal:scale(20)}}>



                  <TouchableOpacity activeOpacity={0.5} >

                <View style={{borderWidth:0.6, marginTop:scale(5),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>


                     <TouchableOpacity >
                          <View style={{flexDirection:'row', gap:15,  alignItems:'center',}} >
                          <Icon3 name="settings" color="#1E675E"  size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>General settings</Text>
                            <Text style={{fontWeight:300, fontSize:scale(9)}}>Manage account activities</Text>
                          </View>

                    </View>

                     </TouchableOpacity>
                  


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>







           <TouchableOpacity activeOpacity={0.5} >

                <View style={{borderWidth:0.6, marginTop:scale(15),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>


                     <TouchableOpacity >
                          <View style={{flexDirection:'row', gap:15,  alignItems:'center',}} >
                          <Icon3 name="bell" color="#1E675E"  size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>Notification</Text>
                            <Text style={{fontWeight:300, fontSize:scale(9)}}>Manage account activities</Text>
                          </View>

                    </View>

                     </TouchableOpacity>
                  


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>







  <TouchableOpacity activeOpacity={0.5} >

                <View style={{borderWidth:0.6, marginTop:scale(15),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>


                     <TouchableOpacity >
                          <View style={{flexDirection:'row', gap:15,  alignItems:'center',}} >
                          <Icon3 name="settings" color="#1E675E"  size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>Preference</Text>
                            <Text style={{fontWeight:300, fontSize:scale(9)}}>Manage account activities</Text>
                          </View>

                    </View>

                     </TouchableOpacity>
                  


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>




          <Text style={{fontSize:scale(11), fontWeight:500, marginTop:scale(30), paddingHorizontal:scale(5)}}>Privacy and Security</Text>




                  
        <TouchableOpacity activeOpacity={0.5}>

                <View style={{borderWidth:0.6, marginTop:scale(10),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                           <Icon3 name="settings" color="#1E675E" size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>Change Password</Text>
                            <Text style={{fontWeight:300, fontSize:scale(9), marginTop:scale(2)}}>Edit your password, PIN and privacy</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>





                 
        <TouchableOpacity activeOpacity={0.5}>

                <View style={{borderWidth:0.6, marginTop:scale(20),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                           <Icon name="shield-key-outline" color="#1E675E" size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>Hide Sensitive data</Text>
                            <Text style={{fontWeight:300, fontSize:scale(9), marginTop:scale(2)}}>Edit your password, PIN and privacy</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>











            <TouchableOpacity activeOpacity={0.9}>

                <View style={{borderWidth:0.6, marginTop:scale(20),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(60)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                           <Icon name="shield-key-outline" color="#1E675E" size={scale(17)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(10)}}>{isEnabled ? 'Disable fingerprint Login' : 'Enable FingerPrint Login'}</Text>
                            <Text style={{fontWeight:300, fontSize:scale(8), marginTop:scale(2)}}>Enable for faster login and Improved Security</Text>
                          </View>

                    </View>


                      <View>
                <Switch
          trackColor={{false: 'gray', true: 'black'}}
          thumbColor={isEnabled ? '#f17a28' : 'black'}
          ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={isEnabled}
        />
                    </View>
                  


                </View>
         </TouchableOpacity>









         
       
        <TouchableOpacity activeOpacity={0.5} >

                <View style={{borderWidth:0.6, marginTop:scale(20),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(45)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                          <Icon name="message-question" color="#306532"  size={scale(13)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(9)}}>Help and Support</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>







            
         
        <TouchableOpacity activeOpacity={0.5} onPress={Logout}>

                <View style={{borderWidth:0.6, marginTop:scale(20), marginBottom:scale(20),  borderRadius:15, borderColor:'gray', paddingHorizontal:scale(10), flexDirection:'row', justifyContent:'space-between', alignItems:'center', height:scale(45)}}>

                    <View style={{flexDirection:'row', gap:15,  alignItems:'center',}}>
                          <Icon name="logout" color="#1E675E" size={scale(15)}/>
                          <View>
                            <Text style={{fontWeight:600, fontSize:scale(9)}}>Logout</Text>
                          </View>

                    </View>


                      <View>
                          <Icon2 name="arrow-forward"/>
                    </View>
                  


                </View>
         </TouchableOpacity>





        </View>

      </ScrollView>



      <View style={{height:scale(40)}}></View>
























































        </View>












    )
}







const styles = StyleSheet.create({



    input: {
        height: scale(40),
        margin: scale(12),
        padding: 10,
        width: scale(310),
        borderRadius: 10,
        // borderWidth: 0.6,
        backgroundColor: '#F2F3F5',
        // elevation:10,
        borderBottomColor: '#f17a28',
        borderTopColor: 'white',
        borderBottomWidth: 0.5


    },





    btn: {
        height: scale(45),
        width: scale(250),
        backgroundColor: '#f17a28',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#f17a28',
        borderWidth: 1,



    },




    placeholderImage: {
        width: scale(50),
        height: scale(50),
        borderRadius: 50
    },








});


export default CarOwnerSettings