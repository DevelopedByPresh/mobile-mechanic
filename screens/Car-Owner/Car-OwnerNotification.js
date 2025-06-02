

import {React, useState, useRef, useEffect, useCallback, useMemo} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, TouchableWithoutFeedback , Pressable, Platform, Alert,    Modal, ActivityIndicator, Text,   TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/Octicons'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { MoreOrLess } from "@rntext/more-or-less";


import { Stoploading, ClearMessage, ClearError, LoginUser} from "../../slice/SignUpSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { StatusBar } from 'expo-status-bar';


import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'











const CarOwnerNotification = ()=>{

    const navigation = useNavigation();
      const internetState  = useNetInfo();

      const loggedInUser = AsyncStorage.getItem('role')

    const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)
    const [modalVisible, setModalVisible] = useState(false);
    const [show, setShow] = useState(false)



    const ToggleModal = () => {
        setModalVisible(true);
      };


      const CloseModal = () => {
        setModalVisible(false);
      };
  
  
  




    



   

    return(
        






<View style={{flex:1, width:screenWidth-40, alignSelf:'center'}}  >


<ScrollView  >
 <StatusBar translucent/>

 <View style={{ paddingHorizontal:scale(5), width:screenWidth-40, marginTop:scale(50), flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>

<TouchableOpacity activeOpacity={0.8} onPress={()=>navigation.navigate('CarOwnerDashbaord')}>


    <View onPress={()=>navigation.navigate('CarOwnerDashbaord')}>
        <Text onPress={()=>navigation.navigate('CarOwnerDashbaord')}>
            <Icon2 name="arrow-back" size={scale(30)} onPress={()=>navigation.navigate('CarOwnerDashbaord')}/>
        </Text>
    </View>
    </TouchableOpacity>


    <Text style={{fontSize:scale(17), fontWeight:600}}>Notification</Text>


    <TouchableOpacity onPress={ToggleModal}>


<View  onPress={ToggleModal}>
        <Text  onPress={ToggleModal} >
            <Icon name="dots-horizontal-circle" size={scale(30)}  onPress={ToggleModal} />
        </Text>
    </View>
    </TouchableOpacity>


  
    



 </View>


    {/* recent start */}

 <View style={{width:screenWidth-40, alignSelf:'center',  paddingHorizontal:scale(5), marginTop:scale(20)}}>
            <Text style={{fontWeight:600}}>Recent</Text>

            <View style={{width:screenWidth-40, alignSelf:'center',  paddingHorizontal:scale(5)}}>

         
            <Text style={{fontWeight:600, marginTop:scale(20)}}> <Icon5 color='#f17a28'   name="dot-fill"/>   Mechanic Arrival</Text>
            <View style={{flexDirection:'row', marginTop:scale(10)}}>

            <Text style={{}}> <Icon color='#f17a28'   name="clock"/>  </Text>

            <MoreOrLess
      numberOfLines={3}
    //   textComponent={CustomText}
      textButtonStyle={{ color: '#f17a28' }}
      textStyle={{fontWeight:300, fontSize:scale(10), paddingHorizontal:scale(10) }}
      animated
    >
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took
      a galley of type and scrambled it to make a type specimen book. It has survived not only
      five centuries, but also the leap into electronic typesetting, remaining essentially
      unchanged. It was popularised in the 1960s with the release of Letraset sheets containing
      Lorem Ipsum passages, and more recently with desktop publishing software like Aldus
      PageMaker including versions of Lorem.
    </MoreOrLess>
          

            </View>

            <Text style={{marginTop:scale(10), paddingHorizontal:scale(10), fontSize:scale(10)}}>3 mins ago</Text>

            </View>




            <View style={{width:screenWidth-40, alignSelf:'center',  paddingHorizontal:scale(5), marginTop:scale(10)}}>

         
<Text style={{fontWeight:600, marginTop:scale(20)}}> <Icon5 color='#f17a28'   name="dot-fill"/>    Car Service Completion</Text>
<View style={{flexDirection:'row', marginTop:scale(10)}}>

<Text style={{}}> <Icon color='#f17a28'   name="clock"/>  </Text>

<MoreOrLess
numberOfLines={3}
//   textComponent={CustomText}
textButtonStyle={{ color: '#f17a28' }}
textStyle={{fontWeight:300, fontSize:scale(10), paddingHorizontal:scale(10) }}
animated>

Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
been the industry's standard dummy text ever since the 1500s, when an unknown printer took
a galley of type and scrambled it to make a type specimen book. It has survived not only
five centuries, but also the leap into electronic typesetting, remaining essentially
unchanged. It was popularised in the 1960s with the release of Letraset sheets containing
Lorem Ipsum passages, and more recently with desktop publishing software like Aldus
PageMaker including versions of Lorem.
</MoreOrLess>


</View>

<Text style={{marginTop:scale(10), paddingHorizontal:scale(10), fontSize:scale(10)}}>24 mins ago</Text>

</View>







           
        </View>


        {/* recent end */}

















   {/* earlier start */}


        <View style={{width:screenWidth-40, alignSelf:'center',  paddingHorizontal:scale(5), marginTop:scale(40)}}>
            <Text style={{fontWeight:600}}>Earlier</Text>

            <View style={{width:screenWidth-40, alignSelf:'center',  paddingHorizontal:scale(5)}}>

         
            <Text style={{fontWeight:600, color:'gray', marginTop:scale(20)}}> <Icon5 color='gray'   name="dot-fill"/>   Mechanic Arrival</Text>
            <View style={{flexDirection:'row', marginTop:scale(10)}}>

            <Text> <Icon color='gray'   name="clock"/>  </Text>

            <MoreOrLess
      numberOfLines={3}
    //   textComponent={CustomText}
      textButtonStyle={{ color: '#f17a28' }}
      textStyle={{fontWeight:300, color:'gray', fontSize:scale(10), paddingHorizontal:scale(10) }}
      animated
    >
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took
      a galley of type and scrambled it to make a type specimen book. It has survived not only
      five centuries, but also the leap into electronic typesetting, remaining essentially
      unchanged. It was popularised in the 1960s with the release of Letraset sheets containing
      Lorem Ipsum passages, and more recently with desktop publishing software like Aldus
      PageMaker including versions of Lorem.
    </MoreOrLess>
          

            </View>

            <Text style={{marginTop:scale(10), color:'gray', paddingHorizontal:scale(10), fontSize:scale(10)}}>3 days ago</Text>

            </View>




            <View style={{width:screenWidth-40, alignSelf:'center',  paddingHorizontal:scale(5), marginTop:scale(10)}}>

         
<Text style={{fontWeight:600, color:'gray', marginTop:scale(20)}}> <Icon5 color='gray'   name="dot-fill"/>    Car Service Completion</Text>
<View style={{flexDirection:'row', marginTop:scale(10)}}>

<Text style={{}}> <Icon color='gray'   name="clock"/>  </Text>

<MoreOrLess
numberOfLines={3}
//   textComponent={CustomText}
textButtonStyle={{ color: '#f17a28' }}
textStyle={{fontWeight:300, color:'gray', fontSize:scale(10), paddingHorizontal:scale(10) }}animated>


     Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
been the industry's standard dummy text ever since the 1500s, when an unknown printer took
a galley of type and scrambled it to make a type specimen book. It has survived not only
five centuries, but also the leap into electronic typesetting, remaining essentially
unchanged. It was popularised in the 1960s with the release of Letraset sheets containing
Lorem Ipsum passages, and more recently with desktop publishing software like Aldus
PageMaker including versions of Lorem.


            </MoreOrLess>


</View>

<Text style={{marginTop:scale(10), color:'gray', paddingHorizontal:scale(10), fontSize:scale(10)}}>6 days ago</Text>

</View>







           
        </View>

        {/* earlier end */}



      </ScrollView>










      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={ToggleModal}
        >


<TouchableWithoutFeedback activeOpacity={0.5} onPress={CloseModal}>
          <View style={styles.centeredView} >
            <View style={styles.modalView}>
                <TouchableWithoutFeedback activeOpacity={0.5} onPress={CloseModal}>
                <Text style={styles.modalText}>Clear All</Text>

                </TouchableWithoutFeedback>

                <TouchableWithoutFeedback activeOpacity={0.5} onPress={CloseModal}>
                <Text style={styles.modalText}>Mark All as Read</Text>

                </TouchableWithoutFeedback>
                
             

           
            </View>
          </View>
          </TouchableWithoutFeedback>
        
        
        </Modal>


   
  





      </View>

 

  

  

     



      
    )
}







const styles = StyleSheet.create({






    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      modalView: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: scale(-520),
        marginLeft:scale(200),
        height:scale(80),
         width:scale(110),
        
        backgroundColor: 'white',
        borderRadius: 20,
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
        marginBottom: 10,
        textAlign: 'center',
        fontWeight:'bold'
      },



});


export default CarOwnerNotification