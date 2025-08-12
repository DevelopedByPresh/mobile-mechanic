import { GiftedChat, Time, Message, Composer, LineChart } from 'react-native-gifted-chat';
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
  const [isRecording, setIsRecording] = useState(false);
  const [sound, setSound] = useState(null);

  const [userId, setUserId] = useState('')
  const participantId = item?._id; // Assuming you pass recipientId via navigation


  const socket = io(`https://be-mobile-mech.fly.dev/api/chat?userId=${userId}`);



    const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(audioRecorder);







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



    const startRecording = async () => {
    try {
     const status = await AudioModule.requestRecordingPermissionsAsync();
      if (!status.granted) {
        Alert.alert('Permission to access microphone was denied');
        return;
      }

      setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: true,
      });

        await audioRecorder.prepareToRecordAsync();
           audioRecorder.record();

      // const { recording } = await Audio.Recording.createAsync(
      //   Audio.RecordingOptionsPresets.HIGH_QUALITY
      // );
    //  setRecording(audioRecorder.uri);
      setIsRecording(true);
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  };



   const stopRecording = async () => {
       await audioRecorder.stop();
       console.log(audioRecorder.uri)
    setIsRecording(false);
  //  if (!recording) return;

  //  await recording.stopAndUnloadAsync();
   // const uri = audioRecorder.uri;
    setRecording(null);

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



   const playAudio = async (audioUri) => {
    if (sound) {
      await sound.unloadAsync();
    }
    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri: audioUri }
    );
    setSound(newSound);
    await newSound.playAsync();
  };











  const renderTicks = (message) => {
    if (message.sent && message.received && message.read) {
      return <Icon5 name="checkmark-done" size={15} color="#f17a28" />; // Double checkmark for read
    } else if (message.sent && message.received) {
      return <Icon5 name="checkmark-done" size={15} color="gray" />; // Double checkmark for received
    } else if (message.sent) {
      return <Icon5 name="checkmark" size={15} color="gray" />; // Single checkmark for sent
    }
    return null;
  };







  // const renderBubble = (props) => (
  //   <Bubble
  //     {...props}
  //     wrapperStyle={{
  //       left: {
  //         backgroundColor: '#c2bfbbff', // WhatsApp received message color
  //         borderTopLeftRadius: 0, // No border radius on the top left for received messages
  //       },
  //       right: {
  //         backgroundColor: '#f17a28', // WhatsApp sent message color

  //         borderTopRightRadius: 0, // No border radius on the top right for sent messages
  //       },
  //     }}
  //     textStyle={{
  //       left: { color: '#000' },
  //       right: { color: 'white' },
  //     }}
  //   />
  // );

  const renderInputToolbar = (props) => (
    <InputToolbar
      {...props}
      containerStyle={styles.inputToolbar}
      primaryStyle={styles.inputToolbarPrimary}
    />
  );

  const renderSend = (props) => (
    <Send {...props} containerStyle={styles.sendButtonContainer}>
      <Icon1 name="send" size={24} color="#FFF" />
    </Send>
  );





    const renderBubble = (props) => {
    if (props.currentMessage.audio) {
      return (
        <Bubble
          {...props}
          wrapperStyle={{
            left: { backgroundColor: '#cecbcbff' },
            right: { backgroundColor: '#f17a28' },
          }}
        >
          <Button title="Play Audio" onPress={() => playAudio(props.currentMessage.audio)} />
        </Bubble>
      );
    }
    return <Bubble {...props} />;
  };













  return (


    <View style={{ flex: 1, }}>
      <StatusBar style='light' />

      <View style={{ height: scale(100), backgroundColor: '#f17a28' }}>


        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>


          <View style={{ marginTop: scale(50), paddingHorizontal: scale(20), flexDirection: 'row', alignItems: 'center', gap: scale(10) }}>

            <TouchableOpacity onPress={()=>navigation.navigate('MechanicDetails')}>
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

      //  <LineChart data={audioData} />

        messages={messages}
        onSend={onSend}
        user={{ _id: userId }} // Replace with actual user ID

        renderTime={(props) => (
          <Time
            {...props}
            timeTextStyle={{
              left: { color: 'gray' },
              right: { color: 'white' },
            }}
          />
        )}

        messagesContainerStyle={{
          paddingHorizontal: 0,
        }}






        // renderBubble={(props) => (
        //   <Bubble
        //     {...props}
        //     wrapperStyle={{
        //       left: {
        //         backgroundColor: '#c2bfbbff', // WhatsApp received message color
        //         borderBottomLeftRadius: 5, // Slightly rounded
        //         borderTopLeftRadius: 10,
        //         borderBottomRightRadius: 10,
        //         borderTopRightRadius: 10,
        //       },
        //       right: {
        //         backgroundColor: '#f17a28', // WhatsApp sent message color
        //         borderBottomRightRadius: 5, // Slightly rounded
        //         borderTopLeftRadius: 10,
        //         borderBottomLeftRadius: 10,
        //         borderTopRightRadius: 10,


        //       },
        //     }}

        //     textStyle={{
        //       left: { color: '#000' },
        //       right: { color: 'white' },
        //     }}
        //     renderTicks={() => renderTicks(props.currentMessage)}
        //   />
        // )}
        renderBubble={renderBubble}
        renderInputToolbar={renderInputToolbar}
        renderSend={renderSend}
        placeholder="Message..."
        showUserAvatar={false}
        renderAvatar={() => null}
      />

        <View style={styles.recordButtonContainer}>
        {isRecording ? (
          <Button title="Stop Recording" onPress={stopRecording} color="red" />
        ) : (
          <Button title="Start Recording" onPress={startRecording} />
        )}
      </View>

      {Platform.OS === 'android' && (
        <KeyboardAvoidingView keyboardVerticalOffset={20} />
      )}




      <View>



      </View>

      <View style={{ height: scale(40), backgroundColor: 'whitesmoke' }}></View>



    </View>
  );
};



const styles = StyleSheet.create({

    recordButtonContainer: {
    padding: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
  },




  inputToolbar: {
    backgroundColor: '#F0F0F0',
    borderWidth: 0.2,
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 10,
    marginHorizontal: 10,
    marginBottom: scale(20),
    marginTop: scale(10),
    width: scale(315),
    marginLeft: scale(15)


  },
  inputToolbarPrimary: {
    alignItems: 'center',
  },
  sendButtonContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f17a28',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  },








});











export default ChatScreen;