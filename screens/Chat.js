import { GiftedChat, Time, Message, Composer, } from 'react-native-gifted-chat';
import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { View, Animated, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"
import { StatusBar } from 'expo-status-bar';
import { Bubble, InputToolbar, Send } from 'react-native-gifted-chat';
import Icon1 from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import * as FileSystem from 'expo-file-system';
import { Audio } from 'expo-av';


import * as Permissions from 'expo-permissions'
import * as ImagePicker from 'expo-image-picker';


import { Ionicons } from '@expo/vector-icons';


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
  const [isRecording, setIsRecording] = useState(false);
  const [sound, setSound] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const [userId, setUserId] = useState('')
  const participantId = item?._id;
  const socketRef = useRef(null);


  const socket = io(`https://be-mobile-mech.fly.dev/api/chat?userId=${userId}`);



  useEffect(() => {
    (async () => {
      await Audio.requestPermissionsAsync();
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    })();
  }, []);


  useEffect(() => {
    return () => {
      // Cleanup sound when ChatScreen unmounts
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);




  useEffect(() => {
    // Fetch userId from AsyncStorage or wherever
    const fetchUserId = async () => {
      const value = await AsyncStorage.getItem('userID');
      setUserId(value);
    };
    fetchUserId();
  }, []);



  useEffect(() => {
    if (!userId) return; // wait for userId to be set

    // Initialize socket once userId is ready
    socketRef.current = io(`https://be-mobile-mech.fly.dev/api/chat?userId=${userId}`);

    // Join the room
    socketRef.current.emit('join_room', { userId, participantId: item._id });

    // Listen for incoming messages
    socketRef.current.on('receive_message', (message) => {
      setMessages(prev => GiftedChat.append(prev, message));
    });

    // Cleanup on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.off('receive_message');
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [userId]);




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
    setMessages(prev => GiftedChat.append(prev, newMessages));
    if (socketRef.current) {
      socketRef.current.emit('send_message', {
        message: newMessages[0],
        senderId: userId,
        participantId: item._id,
      });
    }
  };









  const startRecording = async () => {
    try {
      if (isRecording) {
        console.warn('Already recording');
        return;
      }

      const { status } = await Audio.getPermissionsAsync();
      if (status !== 'granted') {
        const { status: newStatus } = await Audio.requestPermissionsAsync();
        if (newStatus !== 'granted') {
          Alert.alert('Permission to access microphone was denied');
          return;
        }
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        //  interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_DO_NOT_MIX,
        shouldDuckAndroid: true,
        //  interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DO_NOT_MIX,
      });

      // If a previous recording exists but not released, unload it
      if (recording) {
        await recording.stopAndUnloadAsync();
        setRecording(null);
      }

      const newRecording = new Audio.Recording();

      await newRecording.prepareToRecordAsync(Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY);
      await newRecording.startAsync();

      setRecording(newRecording);
      setIsRecording(true);
      console.log('Recording started');
    } catch (error) {
      console.error('Failed to start recording:', error);
      setIsRecording(false);
      setRecording(null); // reset on error
    }
  };




  const stopRecording = async () => {
    try {
      if (!recording) {
        console.warn('No recording to stop');
        return;
      }

      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();

      setIsRecording(false);
      setRecording(null); // release

      if (!uri) {
        console.warn('No URI found after recording');
        return;
      }

      console.log('Recording stopped. URI:', uri);

      onSend([
        {
          _id: Math.random().toString(),
          createdAt: new Date(),
          user: {
            _id: userId,
            name: item?.firstName,
          },
          audio: uri,
          text: '',
        },
      ]);
    } catch (error) {
      console.error('Failed to stop recording:', error);
      setIsRecording(false);
      setRecording(null);
    }
  };















  const onPlayPauseAudio = async (audioUri) => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
        setSound(null);
        setIsPlayingAudio(false);
        return;
      }

      const { sound: playbackObj } = await Audio.Sound.createAsync(
        { uri: audioUri },
        { shouldPlay: true },
        (status) => {
          if (status.didJustFinish) {
            setIsPlayingAudio(false);
            playbackObj.unloadAsync();
            setSound(null);
          }
        }
      );

      setSound(playbackObj);
      setIsPlayingAudio(true);
    } catch (error) {
      console.error('Error playing audio:', error);
    }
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
        user: {
          _id: userId,
          name: item?.firstName,
        },
        image: result.assets[0].uri,
      }]);
    }
  };









  const renderBubble = (props) => (
    <Bubble
      {...props}
      wrapperStyle={{
        left: {
          backgroundColor: '#f0f0f0',
          marginLeft: 8,
          marginRight: 40,  // Creates space on the right for LEFT-side messages
        },
        right: {
          backgroundColor: '#f17a28',
          marginRight: 2,
          marginLeft: 40,   // Creates space on the left for RIGHT-side messages
        },
      }}
    />
  );



  // const renderBubble = (props) => {
  //   const { currentMessage, position } = props;
  //   const playingThisAudio = isPlayingAudio && sound?._uri === currentMessage.audio;

  //   return (
  //     <Bubble
  //       {...props}
  //       wrapperStyle={{
  //         left: {
  //           backgroundColor: '#fff',
  //           marginLeft: 10,
  //           marginRight: 60,
  //           borderTopLeftRadius: 16,
  //           borderTopRightRadius: 16,
  //           borderBottomRightRadius: 16,
  //           borderBottomLeftRadius: 0,
  //           padding: 8,
  //         },
  //         right: {
  //           backgroundColor: '#dcf8c6',
  //           marginRight: 10,
  //           marginLeft: 60,
  //           borderTopLeftRadius: 16,
  //           borderTopRightRadius: 16,
  //           borderBottomLeftRadius: 16,
  //           borderBottomRightRadius: 0,
  //           padding: 8,
  //         },
  //       }}
  //       textStyle={{
  //         left: { color: '#000', fontSize: 14 },
  //         right: { color: '#000', fontSize: 14 },
  //       }}
  //     >
  //       {currentMessage.audio && (
  //         <TouchableOpacity
  //           onPress={() => onPlayPauseAudio(currentMessage.audio)}
  //           style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 4 }}
  //         >
  //           <Ionicons
  //             name={playingThisAudio ? 'pause-circle' : 'play-circle'}
  //             size={24}
  //             color={position === 'left' ? '#333' : '#075e54'}
  //           />
  //           <Text style={{
  //             marginLeft: 8,
  //             color: position === 'left' ? '#333' : '#075e54',
  //             fontSize: 14
  //           }}>
  //             {playingThisAudio ? 'Playing...' : 'Play Audio'}
  //           </Text>
  //         </TouchableOpacity>
  //       )}
  //     </Bubble>
  //   );
  // };








  const renderMessage = (props) => {
    const { currentMessage } = props;

    if (currentMessage.audio) {
      const isPlaying = isPlayingAudio && sound?._uri === currentMessage.audio;

      return (
        <View style={{
          padding: 10,
          backgroundColor: currentMessage.user._id === userId ? '#f17a28' : '#e0e0e0',
          borderRadius: 10,
          marginVertical: 5,
          alignSelf: currentMessage.user._id === userId ? 'flex-end' : 'flex-start',
          maxWidth: '80%',
        }}>
          <TouchableOpacity onPress={() => onPlayPauseAudio(currentMessage.audio)} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons
              name={isPlaying ? 'pause-circle' : 'play-circle'}
              size={28}
              color={currentMessage.user._id === userId ? '#fff' : '#333'}
            />
            <Text style={{ marginLeft: 10, color: currentMessage.user._id === userId ? '#fff' : '#000' }}>
              {isPlaying ? 'Playing...' : 'Play Audio'}
            </Text>
          </TouchableOpacity>
        </View>
      );
    }

    return <Message {...props} />;
  };









  const renderActions = (props) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: scale(5), marginLeft: scale(12) }}>
      <TouchableOpacity onPress={pickImage} style={{ marginRight: 10 }}>
        <Ionicons name="image" size={scale(25)} color="#f17a28" />
      </TouchableOpacity>



      <TouchableOpacity
        onPress={async () => {
          if (isRecording) {
            await stopRecording();
          } else {
            await startRecording();
          }
        }}
        style={{ marginRight: 10 }}
      >
        <Ionicons
          name={isRecording ? 'stop-circle' : 'mic'}
          size={scale(25)}
          color={isRecording ? 'red' : '#333'}
        />
      </TouchableOpacity>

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
        user={{ _id: userId }}
        renderBubble={renderBubble}
        renderActions={renderActions}
        renderMessage={renderMessage}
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