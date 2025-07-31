

import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Image, TouchableWithoutFeedback, Pressable, Platform, Alert, Modal, ActivityIndicator, Text, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet, ImageBackground } from "react-native"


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











const MechanicEditProfile = () => {

    const navigation = useNavigation();
    const internetState = useNetInfo();

    const loggedInUser = AsyncStorage.getItem('role')

    const image = 'https://plus.unsplash.com/premium_photo-1664392543043-91b0c3686c7b?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fGJsYWNrJTIwYnVpbGRpbmdzfGVufDB8fDB8fHww'





        const [email, onChangeEmail] = useState('mikeposnerchadwick@gmail.com');
        const [fullname, onChangeName] = useState('Mike Chadwick Posner');
        const [phone, onChangePhone] = useState('08107724784')

        const [bannerImage, setBannerImage] = useState('')
        const [smallImage, setSmallImage] = useState('')


          const imageSource1 = bannerImage ? { uri: bannerImage } : { uri: image }  
          const imageSource2 = smallImage ? { uri: smallImage } : placeholderImage  
   



   
  const pickImageAsync1 = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setBannerImage(result.assets[0].uri);
      console.log(result)

    } else {
      console.log('no image picked')
    }
  };

  // pick profile image function end



   
  const pickImageAsync2 = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSmallImage(result.assets[0].uri);
      console.log(result)

    } else {
      console.log('no image picked')
    }
  };

  // pick profile image function end












    return (







        <View style={{ flex: 1, }}  >
            <StatusBar style='light' />



            <ImageBackground source={imageSource1} style={{ height: scale(230) }} >




                <View style={{ position: 'absolute', top: scale(40), left: scale(20) }}>
                    <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('MechanicProfile')}>
                        <Icon2 name="arrow-back" size={scale(30)} style={{ color: 'white' }} />
                    </TouchableOpacity>

                </View>



                <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', margin: 'auto' }}>
                    <TouchableOpacity activeOpacity={0.5} onPress={pickImageAsync1} >
                        <Icon4 name="camera-retro" size={scale(25)} style={{ color: 'white' }} />
                    </TouchableOpacity>

                </View>


                <View style={{ backgroundColor: 'white', position: 'absolute', top: scale(200), left: scale(20), justifyContent: 'center', alignItems: 'center', borderWidth: 1, width: scale(50), height: scale(50), borderRadius: 50, borderColor: 'black' }}>
                    <Image source={imageSource2} style={styles.placeholderImage} />

                    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', margin: 'auto' }}>
                        <TouchableOpacity activeOpacity={0.5}  onPress={pickImageAsync2}>
                            <Icon4 name="camera-retro" size={scale(15)} style={{ color: 'white' }} />
                        </TouchableOpacity>

                    </View>

                </View>



            </ImageBackground>







            <View style={{ marginTop: scale(40) }}>





                <TextInput
                    placeholder='Enter email..'
                    style={styles.input}
                 onChangeText={text => onChangeEmail(text)}
                   value={email}
                   
                />



                
                <TextInput
                    placeholder='full name..'
                    style={styles.input}
                 onChangeText={text => onChangeName(text)}
                   value={fullname}
                />



                 <TextInput
                    placeholder='phone number..'
                    style={styles.input}
                 onChangeText={text => onChangePhone(text)}
                   value={phone}
                />









                
                    <View style={{justifyContent:'center', flexDirection:'row', paddingHorizontal:scale(20), marginTop:scale(70)}}>
                
                        
                                         <TouchableOpacity activeOpacity={0.6} >
                                           <View style={styles.btn}>
                                             <Text style={{  color:'white', fontWeight:600, fontSize:scale(13)  }}>Save</Text>
                                           </View>
                                         </TouchableOpacity>
                    </View>




            </View>



















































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


export default MechanicEditProfile