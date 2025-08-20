
import { React, useState, useEffect } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Alert, Modal, ActivityIndicator, Text, StatusBar, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"

import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'

import { Stoploading, ClearMessage, ClearError, SignUpUser } from "../../slice/SignUpSlice"
import { SignInWithGoogle } from "../../slice/GoogleSignInSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'


import Toast from 'react-native-toast-message';

const android_client_id = '514088698772-8jnuglnl7j1lf7p355ttp75nga3amqh0.apps.googleusercontent.com'

const ios_client_id = '514088698772-cg70nr75l5h3n927liga624t7ie488rd.apps.googleusercontent.com'




const SignUp = () => {
  const navigation = useNavigation()
  const dispatch = useDispatch()

  const internetState = useNetInfo();


  const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)



  const error = useSelector((state) => state.signUp?.error)
  const message = useSelector((state) => state.signUp?.message)
  const loading = useSelector((state) => state.signUp?.loading)



  const error1 = useSelector((state) => state.GoogleAuth)
  const message1 = useSelector((state) => state.GoogleAuth?.message)
  const loading2 = useSelector((state) => state.GoogleAuth?.loading)

  // console.log(loading2)
  console.log(error1)
  console.log(message1)


  const [email, onChangeEmail] = useState('');
  const [password, onChangePassword] = useState('')
  const [confirmPassword, onChangeConfirmPassword] = useState('')
  const [visible, setVisible] = useState(true)
  const [confirmVisible, setConfirmVisible] = useState(true)
  const [confirmError, setConfirmError] = useState('')




  const RemoveError = () => {
    dispatch(ClearError())
    setConfirmError('')
  }




  const Success = () => {

    if (message) {
      dispatch(ClearMessage())
      //  AsyncStorage.setItem('email', email)
      AsyncStorage.setItem('LoginEmail', email)
      navigation.navigate('VerifyEmail')

    }

  }



  const showSuccessToast = () => {
    Toast.show({
      type: 'success',
      text1: '✅  Successful',
      text2: message,
      position: 'top',
      topOffset: 60,
      onHide: () => Success(),
    });
  }



  useEffect(() => {

    showSuccessToast()


  }, [message])





  const showErrorToast = () => {
    Toast.show({
      type: 'error',
      text1: '🚫   error',
      text2: error || confirmError,
      position: 'top',
      topOffset: 60,
      onHide: () => RemoveError(),
    });
  }


  useEffect(() => {
    showErrorToast()
  }, [error, confirmError])



  const GoogleAuth = () => {

    console.log('i worked')
    dispatch(SignInWithGoogle())
  }









  const HandleSubmit = (e) => {
    e.preventDefault()

    const data = { email, password }

    if (password !== confirmPassword) {
      setConfirmError("Passwords don't match!")
    } else if (internetState.isConnected === false) {
      Alert.alert(
        "No Internet Connection!",
        "Please check your Internet Connection.",
        [{ text: "Okay" }]
      );

    } else {
      dispatch(SignUpUser(data))
    }





  }


















  return (
    <View style={styles.container}>

      <View style={{ backgroundColor: '#f17a28', height: scale(200) }}>

        <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: scale(25) }}>
          <Image source={require('../../images/logo.png')} style={{ width: scale(100), height: scale(100), }} />
          <Text style={{ color: 'white', fontSize: scale(15), fontWeight: 'bold', marginTop: scale(-15) }}>Sign Up</Text>
          <Text style={{ color: 'white', paddingVertical: scale(5), fontSize: scale(11) }}>Create your account</Text>

        </View>



        {error || confirmError ? <Toast /> : ""}

        {message ? <Toast /> : ""}

        <Svg
          height="80%"
          width="100%"
          viewBox="0 0 1402 220"
          style={{ position: 'absolute', top: 140 }}
        >
          <Path
            fill="#f17a28"
            d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />


        </Svg>
      </View>









      <ScrollView style={styles.headerContainer} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>





        <View style={{ display: 'flex', justifyContent: 'center', width: screenWidth - 40, alignSelf: 'center' }}>

          <View style={styles.searchContainer}>
            <TextInput
              placeholder="Enter your email"
              style={styles.inputss}
              placeholderTextColor="#888"
              onChangeText={text => onChangeEmail(text)}
              value={email}

            />

          </View>



          <View style={[styles.searchContainer, { marginTop: scale(30) }]}>
            <TextInput
              placeholder="Enter your password.."
              style={styles.inputss}
              placeholderTextColor="#888"
              type="password"
              secureTextEntry={visible}
              onChangeText={text => onChangePassword(text)}
              value={password}
            />

            <Icon name={visible ? 'eye-off' : 'eye-outline'} style={styles.icon} size={scale(16)} onPress={() => setVisible(!visible)} />
          </View>


          <Text style={{ color: 'gray', paddingHorizontal: scale(5), marginTop: scale(5), fontSize: scale(10) }}>Min of 8 characters, uppercase, lowercase and numbers...</Text>






          <View style={[styles.searchContainer, { marginTop: scale(30) }]}>
            <TextInput
              placeholder="Confirm Password.."
              style={styles.inputss}
              placeholderTextColor="#888"
              type="password"
              secureTextEntry={confirmVisible}
              autoCorrect={false}


              onChangeText={text => onChangeConfirmPassword(text)}
              value={confirmPassword}
            />

            <Icon name={confirmVisible ? 'eye-off' : 'eye-outline'} style={styles.icon} size={scale(16)} onPress={() => setConfirmVisible(!confirmVisible)} />
          </View>






        </View>


        <View style={{ display: 'flex', marginBottom: scale(5), justifyContent: 'center', alignItems: 'center' }}>





          <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>



            <TouchableOpacity activeOpacity={0.8} onPress={HandleSubmit} >
              <View style={{
                height: scale(48),
                width: scale(300),
                backgroundColor: '#f17a28',
                marginTop: scale(50),
                borderRadius: 50,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',

                marginBottom: scale(20)
              }}>
                <Text style={{ fontSize: scale(17), fontWeight: 700, color: 'white' }}>{loading || loading2 ? <ActivityIndicator size="small" color="white" /> : 'Sign up'}</Text>
              </View>
            </TouchableOpacity>





          </View>


        </View>



        <View style={{ marginTop: scale(20), display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'row', gap: 20 }}>

          <View style={{ backgroundColor: 'black', borderColor: 'black', width: scale(100), height: scale(0.5) }}></View>
          <Text style={{ fontWeight: scale(400) }}>or sign up with</Text>
          <View style={{ backgroundColor: 'black', borderColor: 'black', width: scale(100), height: scale(0.5) }}></View>
        </View>



        <TouchableOpacity activeOpacity={0.5} onPress={GoogleAuth}>
          <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: scale(17) }}>
            <Image
              source={{ uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAABR1BMVEX////lQzU0o1NCgO/2twQ9fu9rl/FynvPt8v0xee72tADlQTMwolDkPS7kOyv2uADkNCL98O8ln0kpoEwanUPkNibkMR3nVEjp9ez3zMntioPrenL+9vX++vr74uD73Zj3+v7f7+P519T2xMHwmZP40c7ukYroYFXnUUXzsq3xpaDkOzb98dj/+/HA0vn74auRsvX868VVjPDM2/rK5dGDw5NjtXmn1LJXsG/B4MlMrGZCfffi8eX1u7fsgXrpaF/jKA7re3PyqZXqb2XujDvyoiv1syHpYz3sf0D3wDTwlzPnVT350XTrc0H63Z7nWTD4y1z++ej3w0mnwvf4zm2auPbe5/yFtFzJvUyeul5psF3WvUGVyqKuulXjvTSz0J2ixd1TnrRKo4xMjdtPl79Jn5lGpnFJiORhs3ZKkslJm6Y+pGd8quAEW6SpAAAHw0lEQVR4nO2b2X/bRBCAZUVJG12WddnO4cZOYjtp0yP1FZPELYVCIUAPChTcQjlKKPz/z8i3LUurlbUrrf2b76V9SKX9MrMzu2OX4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAk0yhlM/v7+fzh4XMbtKLIcpO4eL4siLZDlof5y+PlOz2wUUpk/TaopPZL3ckW7MUSUrNIEmKatlKZ+uikPQaI1A6qEiaqrjcZjwVVVOz5VLSK12IUtlZvDtynpaS84NLJ5k5ztoqht3YUrWzx0u0KUuXihVCbyhpKZdLsiUPO1aY8E0H0tpegmQtdWxUaQlwVB5tMx7HwratLKo3QNG2GN6PuweqGs2vF0dLOkpaxI98NXx98XTUKkym6s6WTcSvh2IzGMbDrEXKL9UL4zZru/FYi1hh3KgpphrHzhONWIaOkB4xlKmFavQS6oFdTlpsxKFCOENHaNtsXJT3yWfoCPtx0nI9jsg1CTdqZSdpO46uYGfVBVc+glkWysz+qkewRK+KqhUWTm2ZFDVBpcpCBHcroRu9NCTo59QsC4LcVqjLhKJamnP/r2az2api25aK+PWwkaLchY1tJ6ma3SkfHWYyO30ymcOjcsXWfAZWSpYJwQxuGXX0UuW8R+XfyW9JmsfUio09yHGYm1DSUluIi17+8dxklZE96Nx48fyqRwHrLbimV4ykKFfAmTlJlnSBcS7JlKcmkEqVDUGug5GjinqA+bRCZ3R0YGUP4tRRSeuEGAkeDS7RrKQotxt8mJHs41CPLFRUhlKUOw7s9YoUelL2RFNSrAhmAo9dCx1KyswIcp8GhdB6stBzmRE8SX92GxlEi5ER2cLcEtOfVxGK1nbSK4yKIAjpp1/c9t2DnaQXGJV7Yk9R+NInUxUmxiuReCb0SX/lqSipTH70F4Y7ojBUfPr1fKZK2n7SC4zM1cjQydRv5hStraTXF5kTYUJ6rm1IqaXfhNwDUZh2dLUN+zDp9UXnasbQ1TZUJj4qikhamCWdnrSNFaij7iR1tQ2Vmc9sI3Br3nDcNlYihKN271IctA31MunVEeDEI4TjtmGvQgg9tuG4bSjZpFdHgm/9DJ3N+N1F0qsjwXNfQ2czniS9OhJ4Fpohz/EecXMjIjdoCr5w9/spxFuYhpvr0Vjbo2h4xz9JBfEOruFaNNZvUjT0LaU9MLdhZMPNHygaep1oRrzEfEZ0w7sUDa/8DcWr2AxfUTT8HmF4Ly7D9fsUDRHtUHwQmyHNdvHSfxvillLGDRENX3wRm+EGPcETlCHumS264ekeGC5u6C8oiLgPYduQiRiugWEUmKilVA3Z6Ic0DZ8jDOM709A0ZONcSrHjs3G3oGrIxP2Q6rmUiTs+1dsTE3OazdcUDcnM2qIa0rzjE5mXRjZ8SNMQdclP421EvHkpypDmrA1RTEXhxzM8w40bGKCCSHNe6l9MxXdt45rce276+62fknuNBz6fHwriT7zMmzli73nov1mptkPOp9SIwhvewagTe81rf0OqzYLz3ojis5/5PjKxIG74lxq6pdRzI4q/8EP0LqG3oDrKJtVCw81/n0YQ3/JjSAXxFapnknmFP64LlNMkJoLEdiLCj+qptM9smjpNgp/GLJJ4x11UktL85KnPyXSaOk1iFpkn8Y5TxJFmc4/EG5BMp+kb3g2JYoMKIdXr75Bxmo6bxKxiLeoL9pAhpHqxGPLM3SRm8zRyPb2PKqTUe0WP4beG3noKOoqtaI9HHNjiSVKu//8tZpuEK08bUR6+h/CLKUl7JzfxnVM1/RWjdEXEeW2N8jdNJpwI7iZBTvEGcgJA+14x5lcdbbi4IrLK0L7eT5ELEFx4L6IjSPvyO003KIi8wYc/v+1tBAyp6J/YJqAKzQBZb4Z85sM1ZJGJNYQcd2YGJipv1kP1/t8+CRCMNYQcd20EKxo8fhhrbfN9gGKsIeS4cwxDp+C08U6pxYYp8+bvqANp3CHkuGZgsekhm63gKWqtrvd/X/q/f3yCCGE8B7YpWoHFZujYbqL2Y67Z0kf5IMt/+ivG1gsnS8MoNoN163qr6d07io6ePvWbks2//ArqJvXpxTw49XQsafL1Zi03DmYuVzzrNmRTdyeC+eFvz6ZI9cN7X+pYW3Ekaeimybdb141Gq9XmdVM3PNPc4P/xylTaU1If2lgFdcZzCOpH9I/zbSOJHO2RCz7aLIL54dSVqTG3wimKYfIUH6PtahsxXQu9CFFtwiAb76cVE9qEA5p0FJ0DzqRtxDS6iFtxcsBJqspQVxwdcDbjmlwkoGh+XF9nQdApN3MnE0LozgGHBUHncoBs4REwjP+SdhtyHv50g4UZdhJCkQaFzSibeN/QiYkm8c24yLiOKrU22SOc3iD39RxS1E1yYZRZ2oITajypMOrt86RlfOgaJIqqITMZwAHnjcipKoccJcdO7TqSo2w2GCuhHtSu9UVz1dCvI3/TIRaKdXmB9uj8mzr78RuRa7bNcIE0AkbHDFLsyqb3xNAjeqbcXZ7wTVHstnifuehYTjZM3m8mvhTkzurXvKl7eMr9IXG70a0tWXJ60Bvh11u82UfXB38ajltzBeRmyBWLtdrZWa1WO18xMwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAQ/wNhUPDo3tE+ZAAAAABJRU5ErkJggg==' }}
              style={{ width: scale(35), height: scale(35) }} />

          </View>

        </TouchableOpacity >


        <View style={{ display: 'flex', marginTop: scale(20), marginBottom: scale(20), flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
          <Text style={{ color: 'black', fontSize: scale(11), fontWeight: 700, textAlign: 'center', }}> Already Have an Account?</Text>

          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={{ color: '#f17a28', fontSize: scale(11), fontWeight: 700 }}>Sign in</Text>
          </TouchableOpacity>


        </View>


      </ScrollView>


      <View style={{ height: scale(40), backgroundColor: 'white' }}>

      </View>



    </View>
  )
}



export default SignUp



const styles = StyleSheet.create({



  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    height: scale(40),
    backgroundColor: '#fff',
    marginTop: scale(15)
  },
  inputss: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  icon: {
    marginLeft: 10,
  },



 



  svgCurve: {
    position: 'absolute',
    width: Dimensions.get('window').width
  },


  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  headerContainer: {
    marginTop: scale(50),
    marginHorizontal: 10,


  },









})