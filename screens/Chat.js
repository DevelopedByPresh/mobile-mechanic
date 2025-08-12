import { GiftedChat, Time, Message, Composer, } from 'react-native-gifted-chat';
import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { View, Animated, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"
import { StatusBar } from 'expo-status-bar';
import { Bubble, InputToolbar, Send } from 'react-native-gifted-chat';
import Icon1 from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { Audio } from 'expo-audio';
import * as FileSystem from 'expo-file-system';

import * as Permissions from 'expo-permissions'
import * as ImagePicker from 'expo-image-picker';

import { Ionicons } from '@expo/vector-icons';



import {
  useAudioRecorder,
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorderState,
} from 'expo-audio';





import { scale, verticalScale, } from 'react-native-size-matters'

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome5'
import Icon5 from 'react-native-vector-icons/Ionicons'







//  const audioRecorderPlayer = new AudioRecorderPlayer();


// const socket = io('http://your-server-ip:port');

// https://be-mobile-mech.fly.dev/api/chat?userId=67716e017cf85f4b85bf319b

const ChatScreen = ({ route }) => {





  const item = route.params

  const navigation = useNavigation()
  const [messages, setMessages] = useState([]);

  const [recording, setRecording] = useState(null);
  const [sound, setSound] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [permissionResponse, requestPermission] = Permissions.usePermissions(Permissions.AUDIO_RECORDING);

  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(audioRecorder);
  ;

  const [userId, setUserId] = useState('')
  const participantId = item?._id; // Assuming you pass recipientId via navigation


  const socket = io(`https://be-mobile-mech.fly.dev/api/chat?userId=${userId}`);



  useEffect(() => {
    (async () => {
      await Audio.requestPermissionsAsync();
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    })();
  }, []);







  const GetMyId = async () => {

    const value = await AsyncStorage.getItem('userID')
    setUserId(value)

  }

  useEffect(() => {
    GetMyId()
  }, [])





  useEffect(() => {
    // Join a specific chat room with the recipient
    socket.emit('join_room', { userId: userId, participantId });

    socket.on('receive_message', (message) => {
      setMessages(previousMessages => GiftedChat.append(previousMessages, message));
    });

    return () => {
      socket.off('receive_message');
    };
  }, []);




  const onSend = (newMessages = []) => {
    setMessages(previousMessages => GiftedChat.append(previousMessages, newMessages));
    // Emit message to the server
    socket.emit('send_message', {
      message: newMessages[0],
      senderId: userId,
      participantId
    });
  };








  //   const startRecording = async () => {

  //   try {
  //     if (recording) {
  //       await recording.stopAndUnloadAsync();
  //     }
  //     const newRecording = new Audio.Recording();
  //     await newRecording.prepareToRecordAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
  //     await newRecording.startAsync();
  //     setRecording(newRecording);
  //   } catch (err) {
  //     console.error('Failed to start recording', err);
  //   }
  // };



  const startRecording = async () => {
    try {
      const status = await AudioModule.requestRecordingPermissionsAsync();
      // if (!status.granted) {
      //   Alert.alert('Permission to access microphone was denied');
      //   return;
      // }

      setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: true,
      });

      await audioRecorder.prepareToRecordAsync();
      audioRecorder.record();

      // const { recording } = await Audio.Recording.createAsync(
      //   Audio.RecordingOptionsPresets.HIGH_QUALITY
      // );
      setRecording(audioRecorder.uri);
      //  setIsRecording(true);
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  };




  //   const stopRecording = async () => {
  //   try {
  //     if (recording) {
  //       await recording.stopAndUnloadAsync();
  //       const uri = recording.getURI();
  //       setRecording(null);
  //       onSend([{
  //         _id: Math.random().toString(),
  //         createdAt: new Date(),
  //         user: { _id: 1, name: 'User' },
  //         audio: uri, // Custom audio prop
  //       }]);
  //     }
  //   } catch (err) {
  //     console.error('Failed to stop recording', err);
  //   }
  // };





  const stopRecording = async () => {
    await audioRecorder.stop();
    console.log(audioRecorder.uri)
    // Send the audio message
    onSend([
      {
        _id: Math.random().toString(),
        createdAt: new Date(),
        user: {
          _id: userId,
          name: item?.firstName,
        },
        audio: audioRecorder.uri, // Attach the audio URI
      },
    ]);
  };



  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
    });

    if (!result.canceled) {
      onSend([{
        _id: Math.random().toString(),
        createdAt: new Date(),
        user: { _id: 1, name: 'User' },
        image: result.assets[0].uri,
      }]);
    }
  };




  const playAudio = async (uri) => {
    if (sound) {
      await sound.unloadAsync();
      setSound(null);
      setIsPlayingAudio(false);
    }
    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri },
      { shouldPlay: true },
      status => {
        if (status.didJustFinish) {
          setIsPlayingAudio(false);
          newSound.unloadAsync();
          setSound(null);
        }
      }
    );
    setSound(newSound);
    setIsPlayingAudio(true);
  };



  const renderBubble = (props) => {
    if (props.currentMessage.audio) {
      return (
        <Bubble
          {...props}
          wrapperStyle={{
            left: { backgroundColor: '#f0f0f0' },
            right: { backgroundColor: '#f17a28' },
          }}
        >
          <TouchableOpacity onPress={() => playAudio(props.currentMessage.audio)}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8 }}>
              <Ionicons name={isPlayingAudio && sound?.getURI() === props.currentMessage.audio ? "pause-circle" : "play-circle"} size={24} color={props.position === 'left' ? '#333' : '#fff'} />
              <Text style={{ marginLeft: 8, color: props.position === 'left' ? '#333' : '#fff' }}>
                {isPlayingAudio && sound?.getURI() === props.currentMessage.audio ? 'Playing...' : 'Play Audio'}
              </Text>
            </View>
          </TouchableOpacity>
        </Bubble>
      );
    }
    return <Bubble {...props} />;
  };




  const renderActions = (props) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: scale(5), marginLeft: scale(12) }}>
      <TouchableOpacity onPress={pickImage} style={{ marginRight: 10 }}>
        <Ionicons name="image" size={scale(25)} color="#f17a28" />
      </TouchableOpacity>
      {/* <TouchableOpacity
        onPressIn={startRecording}
        onPressOut={stopRecording}
        style={{ marginRight: 10 }}
      >
        <Ionicons name="mic" size={24} color={recording ? '#f17a28' : '#333'} />
      </TouchableOpacity> */}
    </View>
  );















  return (


    <View style={{ flex: 1, }}>
      <StatusBar style='light' />

      <View style={{ height: scale(100), backgroundColor: '#f17a28' }}>


        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>


          <View style={{ marginTop: scale(50), paddingHorizontal: scale(20), flexDirection: 'row', alignItems: 'center', gap: scale(10) }}>

            <TouchableOpacity onPress={() => navigation.navigate('MechanicDetails')}>
              <Icon5 name="arrow-back" size={25} style={{ color: 'white' }} />
            </TouchableOpacity>


            <Image source={{ uri: item?.profilePictureUri }} style={{ width: scale(30), height: scale(30), borderRadius: 50 }} />


            <View>
              <Text style={{ color: 'white', fontWeight: 900 }}>{item?.firstName + " " + item?.lastName}</Text>
              <Text style={{ fontSize: scale(9), color: 'whitesmoke' }}>Online</Text>
            </View>

          </View>



          <View style={{ marginTop: scale(50), paddingHorizontal: scale(20), flexDirection: 'row', alignItems: 'center', gap: scale(15) }}>

            <TouchableOpacity activeOpacity={0.6}>
              <Icon5 name="call" size={20} style={{ color: 'white' }} />
            </TouchableOpacity>


            <TouchableOpacity activeOpacity={0.6}>
              <Icon5 name="videocam" size={20} style={{ color: 'white' }} />
            </TouchableOpacity>

          </View>



        </View>




      </View>





      <GiftedChat
        messages={messages}
        onSend={onSend}
        user={{ _id: 1 }}
        renderBubble={renderBubble}
        renderActions={renderActions}
        renderMessageAudio={() => null}
      />







      <View>



      </View>

      <View style={{ height: scale(40), backgroundColor: 'whitesmoke' }}></View>



    </View>
  );
};



const styles = StyleSheet.create({









});











export default ChatScreen;