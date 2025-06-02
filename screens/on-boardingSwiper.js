
import {View,  StyleSheet, Text,  Image,  TouchableOpacity}from 'react-native';

import { useNavigation} from '@react-navigation/native';


import Icon from 'react-native-vector-icons/FontAwesome6'
import Onboarding from 'react-native-onboarding-swiper';

import { scale, verticalScale, moderateScale} from 'react-native-size-matters'


import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';




const OnboardingSwiper = ()=>{

    const navigation = useNavigation()

    const Square = ({ isLight, selected }) => {
        let backgroundColor ;
        if (isLight) {
          backgroundColor = selected ? '#FFA500' : '#FFA500';
        } else {
          backgroundColor = selected ? '#FF8C00' : 'rgba(255, 255, 255, 0.5)';
        }
        return (
          <View
            style={{
              width: 7,
              height: 6,
              marginHorizontal: 3,
              backgroundColor,
              marginBottom:300
           
              
              
             
            }}
          />
        );
      };


      


const Done = ({ isLight, ...props }) => (
    <View>


    <TouchableOpacity activeOpacity={0.7}  {...props} onPress={()=>navigation.navigate('SignUp')}>
    <View style={styles.btn}>
        <Text style={{fontSize:scale(22), fontWeight:'bold', color:'white'}}>Get Started</Text>
      </View>
      </TouchableOpacity>

      <View style={{flexDirection:'row', position:'absolute', top:scale(60), left:scale(65), gap:10}}>

<Text style={{ color:'white', fontWeight:scale(700), whiteSpace:'nowrap'}}> Already Have an Account?</Text>

<TouchableOpacity onPress={()=>navigation.navigate('Login')}> 
  <Text style={{color:'#f17a28', fontSize:scale(14),  fontWeight:scale(700)}}>Sign In </Text>  
  
  </TouchableOpacity> 

  </View>


      </View>

);

const Skip = ({ isLight, skipLabel, ...props }) => (

    <TouchableOpacity   {...props}>
    <View style={styles.skip}>
        <Text style={{fontSize:scale(20), fontWeight:500, color:'white'}}>Skip</Text>
      </View>
      </TouchableOpacity>

);

const Next = ({ isLight, ...props }) => (

    
    <TouchableOpacity     {...props}>
    <View style={styles.next}>
      <Text>
      <Icon name="arrow-right-long" color="white" size={scale(18)}/>
      </Text>
    
      </View>
      </TouchableOpacity>

);


const backgroundColor = 'black'




    return(

        <View style={{flex:1, backgroundColor:'black'}}>

          <StatusBar style="light"  />


    
      

    
         <Onboarding   
    DotComponent={Square}
    NextButtonComponent={Next}
    SkipButtonComponent={Skip}
    DoneButtonComponent={Done}
    titleStyles={{ color: 'white',  }} 
    transitionAnimationDuration={800}
    onSkip={() => navigation.navigate("SignUp")}   
    imageContainerStyles={{
       
        
        paddingBottom:0,
    
    }}
    bottomBarHeight={1}

    pages={[


   






      {
        backgroundColor:  backgroundColor,
         image: <Image source={require('../images/image1.png')} style={{width: '100%', height:'100%', justifyContent:'center', alignItems:'center'}} />,
        title:   <Text style={{  position:'absolute', bottom:scale(250), left:scale(15), color:'white', fontSize:scale(20), fontWeight:'bold'}}> {'Find Trusted Mechanics At\n your FingerTips '}</Text>,
        subtitle:    <Text style={{ position:'absolute', paddingVertical:scale(5), bottom:scale(200), left:scale(15), color:'white', fontSize:scale(11), fontWeight:500}}>  {'Locate Skilled Mechanics nearby for any repair needed. \n  Convenience  and Quality. Right when you need it.'} </Text> ,  
      //  titleStyles: { color: 'green', position:'absolute' }, // overwrite default color
    
    
      },
      {
        backgroundColor:backgroundColor,
        image:<Image source={require('../images/image3.png')}    style={{width: '100%', height: '100%', }} />,
         title:  <Text style={{ position:'absolute', bottom:scale(250), left:scale(15), color:'white', fontSize:scale(20), fontWeight:'bold'}}> {'Real-Time Communication And\n Tracking '}</Text>,
        subtitle: <Text style={{ position:'absolute', bottom:scale(200), left:scale(15), color:'white', fontSize:scale(11), fontWeight:500}}>  {'Know Exactly where your customer is with integrated\n  GPS,and communicate instantly with chat and calls.'} </Text>, 
      },
      {
        backgroundColor: backgroundColor,
        image: <Image source={require('../images/image2.png')}   style={{width: '100%', height: '100%'}} />,
        title: <Text style={{ position:'absolute', bottom:scale(250), left:scale(15), color:'white', fontSize:scale(20), fontWeight:'bold'}}> {'Convenient Scheduling and\n Service Request '}</Text>,
        subtitle:   <Text style={{ position:'absolute', bottom:scale(200), left:scale(15), color:'white', fontSize:scale(11), fontWeight:500}}>  {'Easily Schedule Services, review Profiles and\n  keep your car in top shape effortlessly.'} </Text>  
      }
    ]}
  />  



    </View>
        
      
    )


}


export default OnboardingSwiper


const styles = StyleSheet.create({

    btn:{
        height:55,
        marginRight:30,
        width:350,
        backgroundColor:'#f17a28',
        marginBottom:210,
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center',
        elevation:30
        

    }, 
    skip:{
        height:55,
        marginLeft:-130,
        width:350,
        backgroundColor:'transparent',
        marginBottom:210,
        borderRadius:7,
        justifyContent:'center',
        alignItems:'center'

    },


    next:{
        height:30,
        marginRight:20,
        width:65,
        backgroundColor:'#f17a28',
        marginBottom:210,
        borderRadius:50,
        justifyContent:'center',
        alignItems:'center'

    }


 
  })
