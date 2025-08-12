
import {React, useState, useRef, useEffect, useCallback, useMemo} from 'react'

import { useNavigation} from '@react-navigation/native';

import {View, Animated, TouchableWithoutFeedback, Pressable, Platform, Alert,  Button, ImageBackground,  Modal, ActivityIndicator, Text,  Image, TouchableOpacity, TextInput,  Dimensions, ScrollView, SafeAreaView, StyleSheet} from "react-native"


import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import Icon5 from 'react-native-vector-icons/Octicons'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';


import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';




import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";



import { scale, verticalScale, moderateScale } from 'react-native-size-matters'













const MechanicDetails = ({route})=>{

  const item = route.params

 


     

     const navigation = useNavigation();
      const internetState  = useNetInfo();
      const loggedInUser = AsyncStorage.getItem('role')
      const [screenWidth, setScreenWidth]  = useState(Dimensions.get('window').width)

      const [isAboutClicked, setIsAboutClicked] = useState(false)
      const [isReviewClicked, setIsReviewClicked] = useState(false)
      const [part, setPart] = useState('about')



      const AboutPart = ()=>{
        setPart('about')
        setIsAboutClicked(true)
        setIsReviewClicked(false)

      }



      const ReviewPart = ()=>{
        setPart('review')
        setIsReviewClicked(true)
        setIsAboutClicked(false)

      }







      const [backgroundImage, setBackgroundImage] = useState(require('../../images/pw1.jpg')); 
      const imageSources = [
        require('../../images/pw2.jpg'),
        require('../../images/pw3.jpg'),
        require('../../images/pw4.jpg'),
        require('../../images/pw1.jpg'),
      
     
      
      ];

     

      const handleImageClick = (imageSource) => {
        setBackgroundImage(imageSource);
      };
    





 
  

   







    return(




      <View style={{flex:1,}}>
 <StatusBar style="light"  />


          <View style={{ position:'absolute', zIndex:999,  }}>

            <TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate('Mechanics')}>
            <View style={{ flexDirection:'row', gap:scale(250), justifyContent:'space-between', paddingHorizontal:scale(20),  marginTop:scale(35)}}>
            <Icon4 name="arrow-left-long" size={scale(25)}  style={{borderRadius:50, color:'#f17a28', padding:scale(5)}}/>

            </View>
                      
            </TouchableOpacity>
         
          </View>





          <ImageBackground source={backgroundImage} style={styles.backgroundImage}>
      
      </ImageBackground>

<View style={{ width:screenWidth-40, alignItems:'center', alignSelf:'center'}}>


      <View style={styles.thumbnailsContainer}>
          {imageSources.map((source, index) => (
            <TouchableOpacity key={index} onPress={() => handleImageClick(source)}>
              <Image source={source} style={styles.thumbnail} />
            </TouchableOpacity>
          ))}


          
        </View>




        </View>



        <View style={{width:screenWidth - 40, alignSelf:'center', marginTop:scale(20), flexDirection:'row', justifyContent:'space-between'}}>
       <Text style={{fontSize:scale(12), fontWeight:900}}>{item?.firstName + " " + item?.lastName}</Text>
          <Text style={{fontWeight:700, fontSize:scale(10)  }}> <Icon2 name="star" color='#f17a28' size={scale(10)}/> 4.0</Text>
      </View>


      <View style={{width:screenWidth - 40, alignSelf:'center', marginTop:scale(5)}}>
      <Text style={{fontSize:scale(10), fontWeight:300}}>{ item?.streetAddress + " " + item?.city + " "  + "," + " " + item?.state}</Text>
      <Text style={{fontSize:scale(10), fontWeight:300, marginTop:scale(5)}}>{ item?.email}</Text>

      </View>

     
     <View style={{width:screenWidth - 40,  alignSelf:'center', marginTop:scale(20), flexDirection:'row', justifyContent: "space-around",}}>
        <Text style={part === 'about' ? styles.active : styles.notActive } onPress={AboutPart}>    About     </Text>
        <Text style={part === 'review' ? styles.active : styles.notActive } onPress={ReviewPart}>    Reviews     </Text>
       
     </View>



      {/* About start  */}

{part === 'about' &&
      <View style={{width:screenWidth-40, marginTop:scale(20), alignSelf:'center'}}>

        <Text style={{fontWeight:700, fontSize:scale(12)}}>Services</Text>

        <View>

            
         <Text style={{fontWeight:300, marginTop:scale(9)}}>    <Icon5 color='black'   name="dot-fill"/>  Engine Repair and Maintenance</Text>
         <Text style={{fontWeight:300, marginTop:scale(9)}}>    <Icon5 color='black'   name="dot-fill"/>  Brake Services</Text>
         <Text style={{fontWeight:300, marginTop:scale(9)}}>    <Icon5 color='black'   name="dot-fill"/>  Suspension and Steering</Text>
         <Text style={{fontWeight:300, marginTop:scale(9)}}>    <Icon5 color='black'   name="dot-fill"/>  Exhaust System Service</Text>
         <Text style={{fontWeight:300, marginTop:scale(9)}}>    <Icon5 color='black'   name="dot-fill"/>  Routine Maintenance</Text>

        </View>


        <Text style={{fontWeight:700, fontSize:scale(11), marginTop:scale(20)}}>Service Provider</Text>


<View style={{marginTop:scale(8), flexDirection:'row', alignItems:'center', gap:scale(10), justifyContent:'space-between'}}>

        <View style={{marginTop:scale(15), flexDirection:'row', alignItems:'center', gap:scale(10)}}>
            <Image source={{uri:item?.profilePictureUri}} style={{width:scale(30), height:scale(30), borderRadius:50}}/>
            <Text style={{fontWeight:700, fontSize:scale(11), }}>Mike James</Text>
        </View>


        <View style={{flexDirection:'row', alignItems:'center', justifyContent:'center', gap:scale(15)}}>

     
        <Icon2 name="call" size={scale(13)} style={{backgroundColor:'whitesmoke', padding:scale(6), borderRadius:50, color:'#f17a28'}}/>
   



         <TouchableOpacity onPress={()=>navigation.navigate('ChatScreen',item)} >
        <Icon name="message" size={scale(13)} style={{backgroundColor:'whitesmoke', padding:scale(6), borderRadius:50, color:'#f17a28'}}/>


         </TouchableOpacity>

         

        </View>








        </View>

<View style={{ justifyContent:'center',  alignItems:'center', alignSelf:'center', marginBottom:scale(5)}}>
        
        <TouchableOpacity activeOpacity={0.7}   onPress={()=>navigation.navigate('RequestService', item)}>
                   <View style={ styles.buttons2 }>
                       <Text style={{color:'white'}}>Request Service</Text>
                     </View>
                     </TouchableOpacity>

                     </View>








      </View>}



    {/* About end */}










    {/* review start */}


{part === 'review' &&


 <ScrollView>





    <View style={{width:screenWidth-40,  marginTop:scale(10), alignSelf:'center'}}>

        <View style={{ height:scale(110), borderWidth:0.2,  elevation:3}}>
            <Text style={{ fontWeight:600, fontSize:scale(10),  marginTop:scale(15), paddingHorizontal:scale(10)}}>Emma Adekunle</Text>




            <View style={{ flexDirection:'row', display:'flex', marginTop:scale(10), justifyContent:'space-between', paddingHorizontal:scale(10)}}>

                <View  style={{ flexDirection:'row', }}>

                    
            <Text><Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>

            <Text style={{fontSize:scale(10), fontWeight:600}}> 5.0</Text>

                </View>


            <Text style={{fontWeight:600, fontSize:scale(9), paddingHorizontal:scale(10)}}>13 - 04 - 2025</Text>



            </View>


            <Text style={{paddingHorizontal:scale(15), fontSize:scale(8), marginTop:scale(15)}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took
      a galley of type and scrambled it to make a type specimen book. It has survived not only .</Text>






        </View>


        <View style={{ height:scale(110),marginTop:scale(10), borderWidth:0.2, elevation:3}}>
            <Text style={{ fontWeight:600,  marginTop:scale(15), paddingHorizontal:scale(10)}}>Michael Okon</Text>




            <View style={{ flexDirection:'row', display:'flex', marginTop:scale(10), justifyContent:'space-between', paddingHorizontal:scale(10)}}>

                <View  style={{ flexDirection:'row', }}>

                    
            <Text><Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>


            <Text style={{fontSize:scale(10), fontWeight:600}}> 4.0</Text>

                </View>


            <Text style={{fontWeight:600, fontSize:scale(9), paddingHorizontal:scale(10)}}>06 - 04 - 2025</Text>



            </View>


            <Text style={{paddingHorizontal:scale(15), fontSize:scale(8), marginTop:scale(15)}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took
      a galley of type and scrambled it to make a type specimen book. It has survived not only .</Text>






        </View>





        <View style={{ height:scale(110),marginTop:scale(10), borderWidth:0.2, elevation:3}}>
            <Text style={{ fontWeight:600,  marginTop:scale(15), paddingHorizontal:scale(10)}}>Michael Okon</Text>




            <View style={{ flexDirection:'row', display:'flex', marginTop:scale(10), justifyContent:'space-between', paddingHorizontal:scale(10)}}>

                <View  style={{ flexDirection:'row', }}>

                    
            <Text><Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>


            <Text style={{fontSize:scale(10), fontWeight:600}}> 4.0</Text>

                </View>


            <Text style={{fontWeight:600, fontSize:scale(9), paddingHorizontal:scale(10)}}>06 - 04 - 2025</Text>



            </View>


            <Text style={{paddingHorizontal:scale(15), fontSize:scale(8), marginTop:scale(15)}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took
      a galley of type and scrambled it to make a type specimen book. It has survived not only .</Text>






        </View>




        
        <View style={{ height:scale(110),marginTop:scale(10), borderWidth:0.2, elevation:3}}>
            <Text style={{ fontWeight:600,  marginTop:scale(15), paddingHorizontal:scale(10)}}>Michael Okon</Text>




            <View style={{ flexDirection:'row', display:'flex', marginTop:scale(10), justifyContent:'space-between', paddingHorizontal:scale(10)}}>

                <View  style={{ flexDirection:'row', }}>

                    
            <Text><Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>


            <Text style={{fontSize:scale(10), fontWeight:600}}> 4.0</Text>

                </View>


            <Text style={{fontWeight:600, fontSize:scale(9), paddingHorizontal:scale(10)}}>06 - 04 - 2025</Text>



            </View>


            <Text style={{paddingHorizontal:scale(15), fontSize:scale(8), marginTop:scale(15)}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took
      a galley of type and scrambled it to make a type specimen book. It has survived not only .</Text>






        </View>




        
        <View style={{ height:scale(110),marginTop:scale(10), borderWidth:0.2, elevation:3}}>
            <Text style={{ fontWeight:600,  marginTop:scale(15), paddingHorizontal:scale(10)}}>Michael Okon</Text>




            <View style={{ flexDirection:'row', display:'flex', marginTop:scale(10), justifyContent:'space-between', paddingHorizontal:scale(10)}}>

                <View  style={{ flexDirection:'row', }}>

                    
            <Text><Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>
            <Text> <Icon2 name="star" color='#f17a28' size={scale(10)}/> </Text>


            <Text style={{fontSize:scale(10), fontWeight:600}}> 4.0</Text>

                </View>


            <Text style={{fontWeight:600, fontSize:scale(9), paddingHorizontal:scale(10)}}>06 - 04 - 2025</Text>



            </View>


            <Text style={{paddingHorizontal:scale(15), fontSize:scale(8), marginTop:scale(15)}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took
      a galley of type and scrambled it to make a type specimen book. It has survived not only .</Text>






        </View>



       


        




<View style={{ justifyContent:'center',  alignItems:'center', alignSelf:'center', marginBottom:scale(5)}}>
        
        <TouchableOpacity activeOpacity={0.7}   onPress={()=>navigation.navigate('RequestService', item)}>
                   <View style={ styles.buttons2 }>
                       <Text style={{color:'white'}}>Request Service</Text>
                     </View>
                     </TouchableOpacity>

                     </View>









       
    </View>
 </ScrollView>





    
    
    
    }


    {/* review end */}





       

       
  
       



<View style={{height:scale(40)}}></View>
 

  

      </View>
    



      
    )
}







const styles = StyleSheet.create({


    buttons2:{
        height:scale(45),
        color:'white',
        width:scale(250),
        backgroundColor:'#f17a28',
        marginTop:scale(40),
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center',
        marginBottom:scale(20)
        
      
      },


    active:{
        fontSize:scale(12), 
        fontWeight:600, 
        borderBottomWidth:1,
         paddingBottom:2,
         borderBottomColor:'#f17a28',
         color:'#f17a28'

    },


    notActive:{
        fontSize:scale(12), 
        fontWeight:600, 
        color:'black'

    },





    backgroundImage: {
        height:scale(200),
      
     
        resizeMode: 'contain',
        justifyContent: 'center',
        alignItems: 'center',
      },
      thumbnailsContainer: {
        flexDirection: 'row',
        marginTop: scale(10),
      },
      thumbnail: {
        width: scale(78),
        height:scale(80),
        marginHorizontal: scale(4),
        borderRadius:scale(5),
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


export default MechanicDetails