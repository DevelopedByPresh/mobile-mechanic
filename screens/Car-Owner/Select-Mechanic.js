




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
import placeholderImage from "../../images/profile.png"
import placeholderWorkImage from "../../images/gallery-import.png"


import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";


import MapView from 'react-native-maps';

import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import DateTimePicker from '@react-native-community/datetimepicker';









const SelectMechanic = ()=>{

    const navigation = useNavigation();
      const internetState  = useNetInfo();

      const loggedInUser = AsyncStorage.getItem('role')

      const [modalVisible, setModalVisible] = useState(false);
      const [modalVisible2, setModalVisible2] = useState(false);
      const linePosition = useRef(new Animated.Value(-1)).current; 
    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
     const [value, onChangeText] =useState('');

     
    const [openDrawer, setDrawerOpen] = useState(false)
         const [active, setActive] = useState(false)
            const [clicked, setClicked] = useState(false)
            const [clicked2, setClicked2] = useState(false)

        
            const [selectedOption, setSelectedOption] = useState(null);
            const sheetRef = useRef(null);

            const options = [ '35 - 44', '45 - 64', '41 - 66', '40 - 54', '5' ];
            const [show, setShow] = useState(false)























  // variables
  const data = useMemo(
    () =>
      Array(50)
        .fill(0)
        .map((_, index) => `index-${index}`),
    []
  );
  const snapPoints = useMemo(() => ["60%", "60%", "100%"], []);

  // callbacks
  const handleSheetChange = useCallback((index) => {
   
  }, []);


 





        
     const handleCheck = (option) => {
        setSelectedOption(option === selectedOption ? null : option);
      };
  

        
                const AgeCheckbox = ({ label, isChecked, onCheck }) => (
                    <TouchableOpacity style={styles.checkboxContainer} onPress={onCheck}>
                      <View style={{ justifyContent:'center' }}>
                       <Icon2 name={ isChecked ? 'radio-button-checked' : 'radio-button-unchecked'} color={isChecked ?"#f17a28" : '#f17a28'} size={scale(20)} />
                      </View>
                    
                    </TouchableOpacity>
                  );
                  






      const Cancel = ()=>{
       // setShow(false)
        navigation.navigate('ScheduleServices')
      }

      const Select = ()=>{
        setModalVisible2(true)
      }

 
  



      
   
        
    





    return(




      <View style={{flex:1, }}>

 <StatusBar translucent backgroundColor="white"   />


 <ScrollView>

 


        <View style={styles.container} >





    {/* modal container start */}
     <View>








      <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible2}
          onRequestClose={() => {
            setModalVisible2(!modalVisible2);
          }}>
          <View style={styles.centeredView}>

       

            
            <View style={styles.modalView}>
                <Text style={{marginTop:scale(-10)}}> <Icon name="checkbox-marked-circle" size={scale(35)}  color="#f17a28"/></Text>

              <Text style={{fontWeight:700,  marginTop:scale(10)}}> Request Scheduled</Text>
              <Text style={{fontWeight:300, fontSize:scale(9), marginTop:scale(4)}}>You have Successfully Scheduled a Service!</Text>


              <View style={{display:'flex', justifyContent:'center', flexDirection:'row', gap:15, alignItems:'center', alignSelf:'center'}}>



      <TouchableOpacity activeOpacity={0.7}  onPress={()=>navigation.navigate('CarOwnerDashbaord')}>
      <View style={{ height:scale(40),width:scale(170), backgroundColor:'#f17a28', marginTop:scale(15),borderRadius:10,justifyContent:'center',alignItems:'center',borderColor:'#f17a28',borderWidth:1,}}>
        <Text style={{color:'white'}}>Done</Text>
      </View>
      </TouchableOpacity>

      </View>
            </View>
          </View>
        </Modal>

        </View>

        {/* modal container end */}









            <ScrollView  style={{flex:1}} showsHorizontalScrollIndicator={false}>
            <Text style={{fontSize:moderateScale(13), paddingHorizontal:scale(20), fontWeight:500,  marginTop:scale(50)}}>Select Mechanic</Text>
   
         <Text style={{fontSize:moderateScale(9), paddingHorizontal:scale(20), fontWeight:400, marginTop:moderateScale(5)}}>Choose your Mechanic to confirm your Schedule.</Text>

            <View  style={{width:screenWidth-40, marginTop:scale(10), alignSelf:'center', alignItems:'center',}}>
          



      
            {options.map((option) => (
    <TouchableOpacity activeOpacity={0.9}    key={option}  onPress={() => handleCheck(option)} >


            <View key={option} 
            style={{
                elevation:8,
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





            <View style={{display:'flex', marginBottom:scale(10), justifyContent:'center', flexDirection:'row', gap:15, alignItems:'center', alignSelf:'center'}}>
            
            
                   <TouchableOpacity activeOpacity={0.7} onPress={Cancel} >
                       <View style={ styles.buttons}>
                           <Text style={ styles.textColor1}>Cancel</Text>
                         </View>
                         </TouchableOpacity>
            
            
                         <TouchableOpacity activeOpacity={0.7} onPress={Select} >
                         <View style={styles.buttons}>
                           <Text style={ styles.textColor1}>Select</Text>
                         </View>
                         </TouchableOpacity>
            
                         </View>

          






         </ScrollView>














        





   




       
      </View>
    

</ScrollView>




{/* bottom Navigation */}

<View style={{marginBottom:moderateScale(4), gap:20, paddingVertical:scale(10),  flexDirection:'row',  justifyContent:'space-evenly', }}>


      
<TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('CarOwnerDashbaord')}>
<View style={{justifyContent:'center', alignItems:'center', paddingVertical:moderateScale(2),  }} >
<Icon name="home" size={scale(20)} color="gray"/>
<Text style={{fontSize:moderateScale(11), fontWeight:600, color:'gray'}} >Home</Text>

</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.7}>
<View style={{justifyContent:'center', alignItems:'center'}} onPress={() => setIsPressed(true)}>
<Icon2 name="home-repair-service" size={scale(20)}   color="#f17a28"/>
<Text style={{fontSize:moderateScale(11), fontWeight:600, color:'#f17a28'}}>Services</Text>

</View>
</TouchableOpacity>




<TouchableOpacity activeOpacity={0.7}>
<View style={{justifyContent:'center', alignItems:'center'}}>
<Icon2 name="chat" size={scale(20)}  color="gray"/>
<Text style={{fontSize:moderateScale(11), fontWeight:600, color:'gray'}}>Chat</Text>

</View>
</TouchableOpacity>





<TouchableOpacity activeOpacity={0.7}>
<View style={{justifyContent:'center', alignItems:'center'}}>
<Icon2 name="person" size={scale(20)}  color="gray"/>
<Text style={{fontSize:moderateScale(11), fontWeight:600, color:'gray'}}>Profile</Text>

</View>
</TouchableOpacity>






</View>

{/* bottom navigation end */}
  

      </View>
    



      
    )
}







const styles = StyleSheet.create({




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
     backgroundColor:'rgba(0,0,0,0.2)'
  },






  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    width:scale(320),
    height:scale(170),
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
    height: moderateScale(48),
   marginTop:moderateScale(10),
    padding: 10,
    width:moderateScale(340),
    borderRadius:10,
    borderWidth: 0.2,
    backgroundColor:'white',
    elevation:10,
    borderColor:'gray'
 

  },



  
  input: {
    height: moderateScale(78),
  
    width:moderateScale(340),
    borderRadius:10,
    paddingLeft:10,
    borderColor:'gray',
    marginTop:8,
    borderWidth:1,

    
 

  },



  placeholderWorkImage:{
    width:moderateScale(20),
    height:moderateScale(20)

},



    workImage:{
        width:moderateScale(60),
         height:moderateScale(60), 
         resizeMode:'cover',
        

    },

  dropdownButtonStyle: {
    width: moderateScale(330),
    justifyContent:'center',
    textAlign:'center',
    height: 50,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(12),
    marginTop:moderateScale(-4),
    borderWidth: 0.2,
    backgroundColor:'white',
    elevation:5,
    borderColor:'gray'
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




  textColor1:{
    fontSize:moderateScale(17),
    fontWeight:700,
     color:'#f17a28'


},

textColor2:{
    fontSize:moderateScale(17),
    fontWeight:700,
     color:'white'



},








  btn:{
    height:moderateScale(50),
    width:moderateScale(340),
    backgroundColor:'transparent',
    marginTop:moderateScale(25),
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center',
    borderColor:'#f17a28',
    borderWidth:1,

    

},


btn2:{
    height:moderateScale(50),
    color:'white',
    width:moderateScale(340),
    backgroundColor:'#f17a28',
    marginTop:moderateScale(25),
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center'
    

},







buttons:{
  height:moderateScale(40),
  width:moderateScale(150),
  backgroundColor:'transparent',
  marginTop:moderateScale(25),
  borderRadius:10,
  justifyContent:'center',
  alignItems:'center',
  borderColor:'#f17a28',
  borderWidth:1,

  

},


buttons2:{
  height:moderateScale(40),
  color:'white',
  width:moderateScale(150),
  backgroundColor:'#f17a28',
  marginTop:moderateScale(25),
  borderRadius:10,
  justifyContent:'center',
  alignItems:'center'
  

},




  container2: {
    flex: 1,
   // paddingTop: 200,
    
  },
  contentContainer: {
    flex: 1,
    padding: 14,
   // zIndex:1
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


export default SelectMechanic