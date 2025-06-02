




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









const ScheduleServices = ()=>{

    const navigation = useNavigation();
      const internetState  = useNetInfo();

      const loggedInUser = AsyncStorage.getItem('role')

      const [modalVisible, setModalVisible] = useState(false);
      const [modalVisible2, setModalVisible2] = useState(false);
      const linePosition = useRef(new Animated.Value(-1)).current; 
    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
     const [value, onChangeText] =useState('');
      const [workImages1, setWorkImages1] = useState('');
       const [workImages2, setWorkImages2] = useState('');
       const [workImages3, setWorkImages3] = useState('');
       const [workImages4, setWorkImages4] = useState('');
       const [workImages5, setWorkImages5] = useState('');
     
    const [openDrawer, setDrawerOpen] = useState(false)
         const [active, setActive] = useState(false)
            const [clicked, setClicked] = useState(false)
            const [clicked2, setClicked2] = useState(false)

            const [services, setServices] = useState('')
            const [car, setCar] = useState({})
            const [date, setDate] = useState(new Date())
            const [scheduleDate, setScheduleDate] = useState('')
            const [showPicker, setShowPicker] = useState(false)

            const [time, setTimeState] = useState(new Date());
            const [isTimePickerVisible, setTimePickerVisibility] = useState(false);
            const [scheduleTime, setScheduleTime] = useState('')
            const sheetRef = useRef(null);

            const [show, setShow] = useState(false)




    const WorkImageSource1 = workImages1 ? { uri: workImages1 } : placeholderWorkImage;
      const WorkImageSource2 = workImages2 ? { uri: workImages2 } : placeholderWorkImage;
      const WorkImageSource3 = workImages3 ? { uri: workImages3 } : placeholderWorkImage;
      const WorkImageSource4 = workImages4 ? { uri: workImages4 } : placeholderWorkImage;
      const WorkImageSource5 = workImages5 ? { uri: workImages5 } : placeholderWorkImage;







      const onChangeTime = (event, selectedDate) => {
        const currentDateTime = selectedDate || time;
       // setTime(currentDateTime);
        setTimeState(currentDateTime);
        setTimePickerVisibility(false);
        setScheduleTime(currentDateTime.toLocaleTimeString())
    };

    const showTimePicker = () => {
        setTimePickerVisibility(true);
    };



      const ToggleDatePicker = ()=>{
        setShowPicker(!showPicker)
      }
  

      const onChange = ({type}, selectedDate)=>{
        if (type=== 'set'){
          const currentDate = selectedDate
          setDate(currentDate)

          if(Platform.OS === 'android'){
            ToggleDatePicker()
            setScheduleDate(currentDate.toDateString())
          }

        }else{
          ToggleDatePicker()
        }

      }



      const ConfirmIOSDate = ()=>{
        setScheduleDate(date.toDateString())
        ToggleDatePicker()

      }



    
  
  const carList = [
    { name: 'Acura', id: 1},
    { name: 'Ford', id: 2},
    { name: 'Honda', id: 3},
    { name: 'Hyundia', id: 4},
    { name: 'KIA', id: 5},
    { name: 'Nissan', id: 6},
    { name: 'Lexus', id: 7},
    { name: 'Suzuki', id: 8},
    { name: 'Toyota', id: 9},
    { name: 'Volkswagen', id: 10},

  ];




  const items = [
    { name: 'Engine Repair & Maintenance', id: 1},
    { name: 'Transmission Services', id: 2},
    { name: 'Brake Services', id: 3},
    { name: 'Suspension & Steering', id: 4},
    { name: 'Air Conditioning & Heating', id: 5},
    { name: 'Exhaust System Services', id: 6},
    { name: 'Tyre & Wheel Services', id: 7},
    { name: 'Body & Paint Services', id: 8},
    { name: 'Diagnostic Services', id: 9},
    { name: 'Glass & Windshield Repair', id: 10},
    { name: 'Routine Maintenance', id: 11},
    { name: 'Fuel System Services', id: 12},
    { name: 'Electrical System Services', id: 13},
    { name: 'Others', id: 14},
  ];






  
    const PickWorkeAsync1 = async () => {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
  
      if (!result.canceled) {
          setWorkImages1(result.assets[0].uri);
        console.log(result)
       
      } else {
       console.log('no image selected')
      }
    };
  
  
  
    const PickWorkeAsync2 = async () => {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
  
      if (!result.canceled) {
          setWorkImages2(result.assets[0].uri);
        console.log(result)
       
      } else {
        console.log('no image selected')
      }
    };
  
  
  
  
    const PickWorkeAsync3 = async () => {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
  
      if (!result.canceled) {
          setWorkImages3(result.assets[0].uri);
        console.log(result)
       
      } else {
        console.log('no image selected')
      }
    };
  
  
    const PickWorkeAsync4 = async () => {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
  
      if (!result.canceled) {
          setWorkImages4(result.assets[0].uri);
        console.log(result)
       
      } else {
        console.log('no image selected')
      }
    };
  
  
  
  
    const PickWorkeAsync5 = async () => {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
  
      if (!result.canceled) {
          setWorkImages5(result.assets[0].uri);
        console.log(result)
       
      } else {
        console.log('no image selected');
      }
    };
  












  // variables
  const data = useMemo(
    () =>
      Array(50)
        .fill(0)
        .map((_, index) => `index-${index}`),
    []
  );
  const snapPoints = useMemo(() => ["25%", "25%", "25%"], []);

  // callbacks
  const handleSheetChange = useCallback((index) => {
   
  }, []);


 





  
                  





        const Submit =()=>{
        //  setModalVisible(true)
        setShow(true)


          
         Animated.loop(
            Animated.timing(linePosition, {
              toValue: 1, // Move to the end of the container
              duration: 1200,
              useNativeDriver: false, // Required for non-view properties
            }),
          ).start();
        
      }

      const Continue = ()=>{
        setShow(false)
        navigation.navigate('SelectMechanic')
      
       
       
      }



    

 
  



      
   
        
    





    return(




      <View style={{flex:1, }}>

 <StatusBar translucent backgroundColor="white"   />


 <ScrollView>

 


        <View style={styles.container} >



            <ScrollView >

   

<View style={{justifyContent:'center', paddingHorizontal:scale(20), marginTop:scale(40)}}>
   <Text style={{fontSize:scale(13), fontWeight:500, marginTop:scale(10)}}>Schedule Services</Text>
   
   <Text style={{fontSize:scale(9), fontWeight:400, marginTop:scale(10)}}>Provide the necessary information to Schedule an assistance.</Text>

<View style={{marginTop:scale(10)}}>
<Text style={{marginLeft:scale(5), paddingVertical:scale(10), fontWeight:scale(300), fontSize:scale(10), marginTop:scale(5)}}>Which car requires a service</Text>

   <SelectDropdown
data={carList}
onSelect={(selectedItem, index) => {
console.log(selectedItem, index);
}}
renderButton={(selectedItem, isOpened) => {
return (
 <View style={styles.dropdownButtonStyle}>
   <Text style={styles.dropdownButtonTxtStyle}>
     {(selectedItem && selectedItem.name) || 'Select Car'}
   </Text>
   <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
 </View>
);
}}
renderItem={(item, index, isSelected) => {
return (
 <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#D2D9DF'})}}>
   <Text style={styles.dropdownItemTxtStyle}>{item.name}</Text>
 </View>
);
}}
showsVerticalScrollIndicator={false}
dropdownStyle={styles.dropdownMenuStyle}
/>

</View>







<View style={{marginTop:scale(5)}}>
<Text style={{marginLeft:scale(5), paddingVertical:scale(10), fontWeight:scale(300), fontSize:scale(10), marginTop:scale(5)}}>Type of service Required</Text>

   <SelectDropdown
data={items}
onSelect={(selectedItem, index) => {
console.log(selectedItem, index);
}}
renderButton={(selectedItem, isOpened) => {
return (
 <View style={styles.dropdownButtonStyle}>
   <Text style={styles.dropdownButtonTxtStyle}>
     {(selectedItem && selectedItem.name) || 'Select Service'}
   </Text>
   <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
 </View>
);
}}
renderItem={(item, index, isSelected) => {
return (
 <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#D2D9DF'})}}>
   <Text style={styles.dropdownItemTxtStyle}>{item.name}</Text>
 </View>
);
}}
showsVerticalScrollIndicator={false}
dropdownStyle={styles.dropdownMenuStyle}
/>

</View>



<Text style={{marginLeft:scale(7), fontWeight:400, fontSize:scale(10), marginTop:scale(20)}}>Add Photos (Optional)</Text>
<View style={{flexDirection:'row', alignItems:'center', justifyContent:'center',gap:17, paddingHorizontal:scale(20), marginTop:scale(2), }}>


<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync1}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
<Image source={WorkImageSource1} style={workImages1 ? styles.workImage : styles.placeholderWorkImage}/>

{workImages1 ?
<Icon2 onPress={()=>setWorkImages1('')}  name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}


</View>
</TouchableOpacity>




<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync2}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
<Image source={WorkImageSource2} style={workImages2 ? styles.workImage : styles.placeholderWorkImage}/>

{workImages2 ?
<Icon2 onPress={()=>setWorkImages2('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}




</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync3}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1,marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
<Image source={WorkImageSource3} style={workImages3 ? styles.workImage : styles.placeholderWorkImage}/>
{workImages3 ?
<Icon2 onPress={()=>setWorkImages3('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}




</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync4}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
<Image source={WorkImageSource4} style={workImages4 ? styles.workImage : styles.placeholderWorkImage}/>

{workImages4 ?
<Icon2 onPress={()=>setWorkImages4('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}




</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync5}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(50), height:scale(50),  borderStyle: 'dashed',  borderColor:'black'}}>
<Image source={WorkImageSource5} style={workImages5 ? styles.workImage : styles.placeholderWorkImage}/>

{workImages5 ?
<Icon2 onPress={()=>setWorkImages5('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-9), left:scale(37)}}  />: ""}




</View>
</TouchableOpacity>



</View>
<Text style={{paddingHorizontal:scale(6), marginTop:scale(5), color:'gray', fontSize:scale(10)}}>Supports JPEG, JPG & PNG</Text>




<Text style={{marginLeft:scale(7), fontWeight:400, fontSize:scale(10), marginTop:scale(17)}}>Description</Text>
<View>
<TextInput
   editable
   multiline
   numberOfLines={4}
   maxLength={40}
   onChangeText={text => onChangeText(text)}
   value={value}
   style={styles.input}
   placeholder='Describe your car issue.....'
 />
</View>




<View>


<Text style={{marginLeft:scale(7), fontWeight:400, fontSize:scale(10), marginTop:scale(15)}}>Date</Text>
  {showPicker &&

<DateTimePicker mode='date' display="spinner" value={date} onChange={onChange} style={{height:scale(120)}}/>}


{showPicker && Platform.OS === 'ios' && (
  <View style={{flexDirection:'row', justifyContent:'space-around'}}> 
<TouchableOpacity activeOpacity={0.7}   onPress={ToggleDatePicker}>
    <View style={ styles.buttons}>
        <Text style={ styles.textColor1}>Cancel</Text>
      </View>
      </TouchableOpacity>






      <TouchableOpacity activeOpacity={0.7}   onPress={ConfirmIOSDate}>
    <View style={ styles.buttons}>
        <Text style={ styles.textColor1}>Confirm</Text>
      </View>
      </TouchableOpacity>

  </View>

)}





{!showPicker &&
<Pressable onPress={ToggleDatePicker}>


   <TextInput
          placeholder='DD/MM/YYYY'
          style={ styles.input2}
           value={scheduleDate}
           editable={false}
           onPressIn={ToggleDatePicker}
          />
          </Pressable>}





 {isTimePickerVisible && (
                    <DateTimePicker
                        value={time}
                        mode="time"
                        onChange={onChangeTime}
                        is24Hour={Platform.OS === 'android' ? true : false}
                    />
                )}




<Text style={{marginLeft:scale(7), fontWeight:400, fontSize:scale(10), marginTop:scale(15)}}>Time</Text>

{!isTimePickerVisible &&

<Pressable onPress={showTimePicker}>

  <TextInput
          placeholder='00.00 PM'
         // type="text"
          style={ styles.input2}
            value={scheduleTime}
            editable={false}
            onPressIn={showTimePicker}
          />

</Pressable>

 
          }
         
</View>



<View style={{display:'flex', marginBottom:scale(20),  justifyContent:'center', flexDirection:'row', gap:15, alignItems:'center', alignSelf:'center'}}>

<TouchableOpacity activeOpacity={0.7}  onPress={()=>navigation.navigate('CarOwnerDashbaord')}>
    <View style={styles.buttons}>
        <Text style={ styles.textColor1}>Cancel</Text>
      </View>
      </TouchableOpacity>


      <TouchableOpacity activeOpacity={0.7}  onPress={Submit}>
      <View style={ styles.buttons}>
        <Text style={ styles.textColor1}>Submit</Text>
      </View>
      </TouchableOpacity>

      </View>






</View>





            </ScrollView>





      {show &&
    
      <BottomSheet
        ref={sheetRef}
        index={1}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        onChange={handleSheetChange}    
      >


        <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>







        <View style={styles.LoadingContainer}>
      <Animated.View
        style={[
          styles.line,
          {
            transform: [{ translateX: linePosition.interpolate({
              inputRange: [-1, 1],
              outputRange: ['-100%', '500%'],
            }) }],
          },
        ]}
      />
    </View>
              <Text style={{fontWeight:700, paddingHorizontal:scale(20),  marginTop:scale(20)}}>Finding Mechanic</Text>
              <Text style={{fontWeight:300, paddingHorizontal:scale(20), fontSize:scale(9), marginTop:scale(5)}}>let's match you with the Mechanic that fits your Schedule!</Text>


              <View style={{display:'flex', marginTop:scale(10), justifyContent:'center', flexDirection:'row', gap:15, alignItems:'center', alignSelf:'center'}}>


     <TouchableOpacity activeOpacity={0.7}   onPress={Continue}>
       <View style={{ height:scale(40),width:scale(270), backgroundColor:'transparent', marginTop:scale(10),borderRadius:10,justifyContent:'center',alignItems:'center',borderColor:'#f17a28',borderWidth:1,}}>
        <Text style={{color:'#f17a28'}}>Cancel Request</Text>
      </View>
      </TouchableOpacity>


      {/* <TouchableOpacity activeOpacity={0.7}  onPress={Continue} >
      <View style={{ height:scale(40),width:scale(120), backgroundColor:'transparent', marginTop:scale(15),borderRadius:10,justifyContent:'center',alignItems:'center',borderColor:'#f17a28',borderWidth:1,}}>
        <Text style={{color:'#f17a28'}}>Continue</Text>
      </View>
      </TouchableOpacity> */}

      </View>
            









    











       
       
        </BottomSheetScrollView>
    



      </BottomSheet>
     
    }


       
      </View>
    

</ScrollView>





<View style={{marginBottom:scale(14), gap:20, flexDirection:'row',  justifyContent:'space-evenly', }}>


      
<TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('CarOwnerDashbaord')}>
<View style={{justifyContent:'center', alignItems:'center', paddingVertical:scale(1),  }} >
<Icon name="home" size={scale(20)} color="gray"/>
<Text style={{fontSize:scale(11), fontWeight:600, color:'gray'}} >Home</Text>

</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.7}>
<View style={{justifyContent:'center', alignItems:'center'}} onPress={() => setIsPressed(true)}>
<Icon2 name="home-repair-service" size={scale(20)}   color="#f17a28"/>
<Text style={{fontSize:scale(11), fontWeight:600, color:'#f17a28'}}>Services</Text>

</View>
</TouchableOpacity>




<TouchableOpacity activeOpacity={0.7}>
<View style={{justifyContent:'center', alignItems:'center'}}>
<Icon2 name="chat" size={scale(20)}  color="gray"/>
<Text style={{fontSize:scale(11), fontWeight:600, color:'gray'}}>Chat</Text>

</View>
</TouchableOpacity>





<TouchableOpacity activeOpacity={0.7}>
<View style={{justifyContent:'center', alignItems:'center'}}>
<Icon2 name="person" size={scale(20)}  color="gray"/>
<Text style={{fontSize:scale(11), fontWeight:600, color:'gray'}}>Profile</Text>

</View>
</TouchableOpacity>






</View>
  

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







  
  input2: {
    height: scale(40),
   marginTop:scale(10),
    padding: 10,
    width:scale(310),
    borderRadius:10,
    borderWidth: 0.2,
    backgroundColor:'white',
    elevation:10,
    borderColor:'gray'
 

  },



  
  input: {
    height: scale(78),
  
    width:scale(310),
    borderRadius:10,
    paddingLeft:10,
    borderColor:'gray',
    marginTop:8,
    borderWidth:1,

    
 

  },



  placeholderWorkImage:{
    width:scale(20),
    height:scale(20)

},



    workImage:{
        width:scale(50),
         height:scale(50), 
         resizeMode:'cover',
        

    },

  dropdownButtonStyle: {
    width: scale(310),
    justifyContent:'center',
    textAlign:'center',
    height: scale(40),
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(12),
    marginTop:scale(-4),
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
    fontSize:scale(17),
    fontWeight:700,
     color:'#f17a28'


},

textColor2:{
    fontSize:scale(17),
    fontWeight:700,
     color:'white'



},








  btn:{
    height:scale(50),
    width:scale(340),
    backgroundColor:'transparent',
    marginTop:scale(25),
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center',
    borderColor:'#f17a28',
    borderWidth:1,

    

},


btn2:{
    height:scale(50),
    color:'white',
    width:scale(340),
    backgroundColor:'#f17a28',
    marginTop:scale(25),
    borderRadius:10,
    justifyContent:'center',
    alignItems:'center'
    

},







buttons:{
  height:scale(40),
  width:scale(150),
  backgroundColor:'transparent',
  marginTop:scale(25),
  borderRadius:10,
  justifyContent:'center',
  alignItems:'center',
  borderColor:'#f17a28',
  borderWidth:1,

  

},


buttons2:{
  height:scale(40),
  color:'white',
  width:scale(150),
  backgroundColor:'#f17a28',
  marginTop:scale(25),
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


export default ScheduleServices