




import {React, useState, useRef, useEffect, useCallback, useMemo} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Animated, KeyboardAvoidingView, TouchableWithoutFeedback, Pressable, Platform, Alert,  Button, ImageBackground,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"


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













const Cancellation = ()=>{

     const navigation = useNavigation();
      const internetState  = useNetInfo();
      const loggedInUser = AsyncStorage.getItem('role')
      const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
     const sheetRef = useRef(null);
     const options = ['Longer Time to Accept', 'Mechanic Not Moving', 'Service no Longer Needed', 'Want to Change Mechanic',];
     const [selectedOption, setSelectedOption] = useState(null);

     const [other, setOther] = useState(false)

     const [value, onChangeText] = useState('');



     const ToggleOther = ()=>{
        setOther(!other)
        setSelectedOption(null)
     }


   
    




     const handleCheck = (option) => {
        setSelectedOption(option === selectedOption ? null : option);
        setOther(false)
      };
  
  


















 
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
              <View style={{  display:'flex',paddingVertical:scale(20), justifyContent:'space-between', flexDirection:'row', alignItems:'center'  }}>
              <Text style={{fontWeight:500}}>{label}</Text>
               <Icon2 name={ isChecked ? 'radio-button-checked' : 'radio-button-unchecked'} color={isChecked ?"#f17a28" : '#f17a28'} size={scale(20)} />
            
              </View>
            
            </TouchableOpacity>
          );
          







    return(




      <View style={{flex:1}}>
 <StatusBar translucent backgroundColor="white"   />



        
          <View >

            <TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate('RequestService')}>
      

            <View style={{ flexDirection:'row', alignItems:'center', gap:scale(15), paddingHorizontal:scale(20),  marginTop:scale(45)}}>
            <Icon2 name="cancel" size={scale(25)}  style={{borderRadius:50, color:'black', padding:scale(5)}}/>
            <Text style={{fontSize:scale(14), fontWeight:500}}>Cancellation Reason</Text>

            </View>
                      
            </TouchableOpacity>
         
          </View>


     








        <ScrollView >
            <View  style={{width:screenWidth-40, alignSelf:'center', marginTop:scale(20)}}>
 
            {options.map((option) => (
             <TouchableOpacity activeOpacity={0.9}    key={option}  onPress={() => handleCheck(option)} >


            <View key={option} 
            style={{paddingHorizontal:scale(5) }}  onPress={() => handleCheck(option)} >


                            <AgeCheckbox  
                            key={option} 
                            label={option}
                             isChecked={selectedOption === option} 
                             onCheck={()=>handleCheck(option)} 
                             /> 
               
                     </View>
               </TouchableOpacity>
                  
                ))}



                <TouchableOpacity activeOpacity={0.7} onPress={ToggleOther}>

       

                <View style={{paddingHorizontal:scale(5), paddingVertical:scale(20), flexDirection:'row', alignItems:'center', justifyContent:'space-between'}}>
                 
                <Text style={{fontWeight:500}}>Other Reasons</Text>

                <Text>
                
                {!other &&
                    <Icon2 name='arrow-forward-ios' size={scale(25)}/>
                }

                   {other &&
                    <Icon3 name='arrow-down' size={scale(25)}/>}

               </Text>

           

                </View>

                </TouchableOpacity>

           {other &&
<View style={{paddingHorizontal:scale(5), marginTop:scale(30)}}>


        <TextInput
          editable
          multiline
          numberOfLines={4}
          maxLength={40}
          onChangeText={text => onChangeText(text)}
          value={value}
          style={styles.textInput}
          placeholder='Describe your Reasons..'
        />

      </View>}
            </View>


                <View style={{justifyContent:'center', alignItems:'center', marginBottom:scale(10)}}>


              <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('CarOwnerDashbaord')} >
                                 <View style={ styles.btn2 }>
                                   <Text style={{color:'white'}}>Done</Text>
                                 </View>
                                 </TouchableOpacity>
                                 </View>
                 </ScrollView>

                



    


  

      </View>
    



      
    )
}







const styles = StyleSheet.create({


    btn2:{
        height:scale(50),
        color:'white',
        width:scale(260),
        backgroundColor:'#f17a28',
        marginTop:scale(35),
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center'
        
    
    },
    




    container: {
        borderBottomColor: '#000',
        borderBottomWidth: 1,
      },
      textInput: {
        paddingHorizontal:scale(10),
        borderWidth:0.3,
        height:scale(80)
        
      
      },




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


export default Cancellation