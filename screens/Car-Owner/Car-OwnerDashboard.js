


import MenuDrawer from 'react-native-side-drawer'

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

import { scale, verticalScale,  } from 'react-native-size-matters'


import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";

import DateTimePicker from '@react-native-community/datetimepicker';









const CarOwnerDashbaord = ()=>{

    const navigation = useNavigation();
      const internetState  = useNetInfo();

      const loggedInUser = AsyncStorage.getItem('role')

      const [modalVisible, setModalVisible] = useState(false);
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
            const [active2, setActive2] = useState(false)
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



                AsyncStorage.getItem('lat')
                .then((value) => {
              const lat = JSON.parse(value);
              console.log(lat, 'lat');
               });
            
            
            
               
                AsyncStorage.getItem('long')
                .then((value) => {
              const long = JSON.parse(value);
              console.log(long, 'long');
               });
            




            // useEffect(() => {
            //   Animated.loop(
            //     Animated.timing(linePosition, {
            //       toValue: 1, // Move to the end of the container
            //       duration: 1200,
            //       useNativeDriver: false, // Required for non-view properties
            //     }),
            //   ).start();
            // }, [linePosition]);
          
    

     const [isPressed, setIsPressed] = useState(false);
    const sheetRef = useRef(null);


    const WorkImageSource1 = workImages1 ? { uri: workImages1 } : placeholderWorkImage;
      const WorkImageSource2 = workImages2 ? { uri: workImages2 } : placeholderWorkImage;
      const WorkImageSource3 = workImages3 ? { uri: workImages3 } : placeholderWorkImage;
      const WorkImageSource4 = workImages4 ? { uri: workImages4 } : placeholderWorkImage;
      const WorkImageSource5 = workImages5 ? { uri: workImages5 } : placeholderWorkImage;




  


    
  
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
        alert('You did not select any image.');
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
        alert('You did not select any image.');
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
        alert('You did not select any image.');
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
        alert('You did not select any image.');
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
        alert('You did not select any image.');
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
  const snapPoints = useMemo(() => ["39%", "70%", "90%"], []);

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
    




    const Activebtn = async ()=>{
            setActive(true)
            setActive2(false)

            setServices('instant')

        }


    

        const Activebtn2 =  async  ()=>{
            setActive(false)
            setActive2(true)
            setServices('scheduled')  
            navigation.navigate('ScheduleServices') 
          
        }





        const ActiveClick = async ()=>{
          setClicked(true)
          setClicked2(false)
          setServices('')


     

      }

 
  

      const ActiveClick2 =  async  ()=>{
        setClicked(false)
        setClicked2(true)
         setModalVisible(true)

         Animated.loop(
          Animated.timing(linePosition, {
            toValue: 1, // Move to the end of the container
            duration: 1200,
            useNativeDriver: false, // Required for non-view properties
          }),
        ).start();
      }



      
   
        
    

    const toggleDrawer = () => {
      setDrawerOpen(true)
    }


    
    const CloseDrawer = () => {
      setDrawerOpen(false)
    }


    const Logout = ()=>{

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





   const drawerContent = () => {
        return (
  

          <View  style={styles.animatedBox}  >
            

           
             <View style={{marginTop:scale(55), marginLeft:scale(30)}}>


                <View style={{  gap:20}}>

              
                            
             <View style={{backgroundColor:'white', marginTop:scale(-10),  justifyContent:'center', alignItems:'center', borderWidth:1, width:scale(45), height:scale(45), borderRadius:50, borderColor:'black'}}>
                 <Image source={placeholderImage} style={styles.placeholderImage}/>
             
             </View>

             <View >
             <Text style={{color:'black', fontSize:scale(15), fontWeight:scale(900)}}>Mike Posner Chadwick</Text>
             <Text style={{color:'black', fontSize:scale(13), color:'#f17a28', paddingVertical:scale(3), fontWeight:scale(600)}}>Mechanic</Text>
         
             {/* <Text  style={{fontWeight:600}}><Icon name="star" size={scale(18)}  color='#f17a28' /> 4.0</Text> */}

             </View>

            

             </View>


             <View style={{width:scale(360), position:'absolute', right:scale(0), top:scale(130), height:scale(4), backgroundColor:'black'}}></View>


             <View style={{marginTop:scale(100), flexDirection:'row', alignItems:'center', gap:10}}>
             <Icon name="bookmark-box-multiple-outline" size={scale(15)}  color='black' />
             <Text style={{fontWeight:scale(700), color:'black', fontSize:scale(13)}}> Summary  Overview</Text>

             </View>


             <View style={{marginTop:12, flexDirection:'row', alignItems:'center', gap:10}}>
             <Icon name="checkbook" size={scale(15)}  color='black' />
             <Text style={{fontWeight:scale(600), color:'black', fontSize:scale(13)}}> Earnings and Payments</Text>

             </View>


             <View style={{marginTop:12, flexDirection:'row', alignItems:'center', gap:10}}>
             <Icon2 name="error-outline" size={scale(15)}  color='black' />
             <Text style={{fontWeight:scale(600), color:'black', fontSize:scale(13)}}> About</Text>

             </View>


             <View style={{width:scale(360), position:'absolute', right:scale(0), top:scale(300), height:scale(4), backgroundColor:'black'}}></View>

             <TouchableOpacity activeOpacity={0.5} onPress={Logout} >
             <View style={{ position:'absolute', top:scale(300), flexDirection:'row', alignItems:'center', gap:20}} onPress={Logout}>
             <Icon3 name="logout" size={20}  color='black' onPress={Logout}  />
             <Text style={{fontWeight:scale(500), fontSize:scale(17), color:'black'}} onPress={Logout}>Logout</Text>
             </View>
             </TouchableOpacity>







             </View>
           


          </View>
        );
      };


    return(




      <View style={{flex:1}}>




    

  

 <StatusBar style='dark'   />


 

 


        <View style={styles.container} onPress={()=>setDrawerOpen(false)}>
       
            
        <MenuDrawer
          open={openDrawer}
          position={'left'}
          drawerContent={drawerContent()}
          drawerPercentage={scale(75)}
          animationTime={250}
          overlay={true}
          opacity={0.1}
        >
         

          <View style={{ position:'absolute', zIndex:999,  }}>

            <View style={{ flexDirection:'row', gap:scale(250), justifyContent:'space-between', paddingHorizontal:scale(20),  marginTop:scale(35)}}>
            <Icon name="menu" size={scale(20)} onPress={toggleDrawer} backgroundColor='#f17a28' style={{borderRadius:50, color:'white', padding:scale(5)}}/>
            <Icon name="bell-outline" size={scale(20)} backgroundColor='white' style={{borderRadius:50, color:'#f17a28', padding:scale(5)}} onPress={()=>navigation.navigate('CarOwnerNotification')}/>

            </View>
         
          </View>


<TouchableWithoutFeedback onPress={CloseDrawer}>


                      
        <View style={styles.container}  >
        
      <MapView style={styles.map}   />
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





        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}>
          <View style={styles.centeredView}>

       

            
            <View style={styles.modalView}>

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
              <Text style={{fontWeight:700, marginRight:scale(150), marginTop:scale(20)}}>Finding Mechanic</Text>
              <Text style={{fontWeight:300, marginRight:50,fontSize:scale(9), marginTop:scale(3)}}>let's match you with the Mechanic that fits your Request!</Text>


              <View style={{display:'flex', marginTop:scale(10), justifyContent:'center', flexDirection:'row', gap:15, alignItems:'center', alignSelf:'center'}}>


     <TouchableOpacity activeOpacity={0.7}  onPress={()=>setModalVisible(false)}>
       <View style={{ height:scale(40),width:scale(120), backgroundColor:'transparent', marginTop:scale(15),borderRadius:10,justifyContent:'center',alignItems:'center',borderColor:'#f17a28',borderWidth:1,}}>
        <Text style={{color:'#f17a28'}}>Cancel Request</Text>
      </View>
      </TouchableOpacity>


      <TouchableOpacity activeOpacity={0.7} onPress={()=>navigation.navigate('Mechanics')} >
      <View style={{ height:scale(40),width:scale(120), backgroundColor:'transparent', marginTop:scale(15),borderRadius:10,justifyContent:'center',alignItems:'center',borderColor:'#f17a28',borderWidth:1,}}>
        <Text style={{color:'#f17a28'}}>Continue</Text>
      </View>
      </TouchableOpacity>

      </View>
            </View>
          </View>
        </Modal>

       









          {services === ""  ?
          <View style={{paddingHorizontal:10, }}>
          <Text style={{fontSize:scale(12), fontWeight:600}}>Choose Request Type</Text>
          <Text style={{fontSize:scale(10), fontWeight:300, marginTop:scale(10)}}>Select a request type Depending on the urgency of assistance needed</Text>
       <View style={{display:'flex', justifyContent:'center', alignItems:'center', alignSelf:'center'}}>
       
       
       
               
               <TouchableOpacity activeOpacity={0.7}  onPress={Activebtn}>
                   <View style={active ? styles.btn2 : styles.btn}>
                       <Text style={active ? styles.textColor2 : styles.textColor1}>Instant Services</Text>
                     </View>
                     </TouchableOpacity>
       
       
                     <TouchableOpacity activeOpacity={0.7}  onPress={Activebtn2}>
                     <View style={active2 ? styles.btn2 : styles.btn}>
                       <Text style={active2 ? styles.textColor2 : styles.textColor1}>Schedule Services</Text>
                     </View>
                     </TouchableOpacity>
       
                     </View>
                     </View> : ""}








{/* instant services start */}


       {services === 'instant' &&

       <ScrollView showsHorizontalScrollIndicator={false} >

   

       <View style={{ paddingHorizontal:5}}>
          <Text style={{fontSize:scale(16), fontWeight:500, marginTop:scale(30)}}>Instant Services</Text>
          
          <Text style={{fontSize:scale(13), fontWeight:400, marginTop:scale(15)}}>Provide the necessary information to get instant assistance.</Text>

<View style={{marginTop:scale(10)}}>
  <Text style={{marginLeft:scale(5), paddingVertical:scale(10), fontWeight:scale(300), fontSize:scale(12), }}>Which car requires a service</Text>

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







<View style={{marginTop:scale(10)}}>
  <Text style={{marginLeft:scale(5), paddingVertical:scale(10), fontWeight:scale(300), fontSize:scale(12), marginTop:scale(5)}}>Type of service Required</Text>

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



<Text style={{marginLeft:scale(7), fontWeight:400, fontSize:scale(12), marginTop:scale(20)}}>Add Photos (Optional)</Text>
<View style={{flexDirection:'row', alignItems:'center', justifyContent:'center',gap:10, paddingHorizontal:20, marginTop:10, }}>


<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync1}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(55), height:scale(55),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource1} style={workImages1 ? styles.workImage : styles.placeholderWorkImage}/>

{workImages1 ?
   <Icon2 onPress={()=>setWorkImages1('')}  name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-10), left:scale(42)}}  />: ""}
    

</View>
</TouchableOpacity>




<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync2}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(55), height:scale(55),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource2} style={workImages2 ? styles.workImage : styles.placeholderWorkImage}/>

    {workImages2 ?
     <Icon2 onPress={()=>setWorkImages2('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-10), left:scale(42)}}  />: ""}
    

    

</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync3}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1,marginTop:scale(5), width:scale(55), height:scale(55),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource3} style={workImages3 ? styles.workImage : styles.placeholderWorkImage}/>
    {workImages3 ?
    <Icon2 onPress={()=>setWorkImages3('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-10), left:scale(42)}}  />: ""}
    

    

</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync4}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(55), height:scale(55),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource4} style={workImages4 ? styles.workImage : styles.placeholderWorkImage}/>

    {workImages4 ?
  <Icon2 onPress={()=>setWorkImages4('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-10), left:scale(42)}}  />: ""}
    

    

</View>
</TouchableOpacity>



<TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync5}>

<View style={{backgroundColor:'white',  justifyContent:'center', alignItems:'center', borderWidth:1, marginTop:scale(5), width:scale(55), height:scale(55),  borderStyle: 'dashed',  borderColor:'black'}}>
    <Image source={WorkImageSource5} style={workImages5 ? styles.workImage : styles.placeholderWorkImage}/>

    {workImages5 ?
    <Icon2 onPress={()=>setWorkImages5('')} name="cancel" size={scale(20)} style={{position:'absolute', top:scale(-10), left:scale(42)}}  />: ""}
    

    

</View>
</TouchableOpacity>



</View>
<Text style={{paddingHorizontal:scale(6), marginTop:scale(5), color:'gray', fontSize:scale(10)}}>Supports JPEG, JPG & PNG</Text>




<Text style={{marginLeft:scale(7), fontWeight:400, fontSize:scale(12), marginTop:scale(20)}}>Description</Text>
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



<View style={{display:'flex', justifyContent:'center', flexDirection:'row', gap:15, alignItems:'center', alignSelf:'center'}}>


       <TouchableOpacity activeOpacity={0.7}  onPress={ActiveClick}>
           <View style={clicked ? styles.buttons2 : styles.buttons}>
               <Text style={clicked ? styles.textColor2 : styles.textColor1}>Cancel</Text>
             </View>
             </TouchableOpacity>


             <TouchableOpacity activeOpacity={0.7}  onPress={ActiveClick2}>
             <View style={clicked2 ? styles.buttons2 : styles.buttons}>
               <Text style={clicked2 ? styles.textColor2 : styles.textColor1}>Submit</Text>
             </View>
             </TouchableOpacity>

             </View>






       </View>





       </ScrollView>
       
       
       }


       {/* instant services end */}






       
        </BottomSheetScrollView>
    



      </BottomSheet>
     
   




   
        </MenuDrawer> 


  




       
      </View>
    

      <TouchableWithoutFeedback onPress={CloseDrawer}>

   <View>

  

    <View style={{marginBottom:scale(50), gap:20, flexDirection:'row', justifyContent:'space-evenly', }}>


      

      <View style={{justifyContent:'center', alignItems:'center', paddingVertical:scale(5),  }} >
      <Icon name="home" size={scale(20)} color="#f17a28"/>
      <Text style={{fontSize:scale(11), fontWeight:600, color:'#f17a28'}} >Home</Text>

      </View>



  <TouchableOpacity onPress={()=>navigation.navigate('Services')}>
      <View style={{justifyContent:'center', alignItems:'center', marginTop:scale(5)}} >
      <Icon2 name="home-repair-service" size={scale(20)}   color="gray"/>
      <Text style={{fontSize:scale(11), fontWeight:600, color:'gray'}}>Services</Text>

      </View>
      </TouchableOpacity>





      <View style={{justifyContent:'center', alignItems:'center'}}>
      <Icon2 name="chat" size={scale(20)}  color="gray"/>
      <Text style={{fontSize:scale(11), fontWeight:600, color:'gray'}}>Chat</Text>

      </View>



      <View style={{justifyContent:'center', alignItems:'center'}}>
      <Icon2 name="person" size={scale(20)}  color="gray"/>
      <Text style={{fontSize:scale(11), fontWeight:600, color:'gray'}}>Profile</Text>

      </View>






    </View>

    
   </View>
   </TouchableWithoutFeedback>

  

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
     backgroundColor:'rgba(0,0,0,0.4)'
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








  
  input: {
    height: scale(78),
  
    width:scale(315),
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
        width:scale(55),
         height:scale(55), 
         resizeMode:'cover',
        

    },

  dropdownButtonStyle: {
    width: scale(300),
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
    width:scale(300),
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
    width:scale(300),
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
    zIndex:1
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


export default CarOwnerDashbaord