import { GiftedChat, Time, Message, Composer, } from 'react-native-gifted-chat';
import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { View,  Text, Image, TouchableOpacity,  StyleSheet } from "react-native"
import { StatusBar } from 'expo-status-bar';
import { Bubble, InputToolbar, Send } from 'react-native-gifted-chat';
import Icon1 from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import * as FileSystem from 'expo-file-system';
import { Audio } from 'expo-av';
import AsyncStorage from '@react-native-async-storage/async-storage';


import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { scale, verticalScale, } from 'react-native-size-matters'
import Icon5 from 'react-native-vector-icons/Ionicons'


import {useSelector, useDispatch} from "react-redux"

import {FetchChatRoomMessage} from "../../slice/ChatSlice"








const ChatScreen = ({ route }) => {

  const dispatch = useDispatch()

  const item = route.params



  

  const navigation = useNavigation()
  const [messages, setMessages] = useState([]);
  const roomId = useSelector((state)=>state.chat.roomId)


  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [sound, setSound] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const [userId, setUserId] = useState('')
  const participantId = item?._id || roomId ;
  const socketRef = useRef(null);

  const chatMessages  = useSelector((state)=>state?.chat?.messages)


  

  useEffect(()=>{
    if(participantId && userId){
    dispatch(FetchChatRoomMessage(participantId))
    }
  },[participantId, userId])



  useEffect(() => {
  if (chatMessages?.length > 0) {
    const formattedMessages = chatMessages.map(msg => ({
      _id: msg._id,
      text: msg.text || '', // or '' if it's an image/audio
      createdAt: new Date(msg.createdAt),
      user: {
        _id: msg.senderId,
        name: msg.senderName || '', // optional
      },
      image: msg.image || undefined,
      audio: msg.audio || undefined,
    }));

    // Sort by most recent
    setMessages(formattedMessages.sort((a, b) => b.createdAt - a.createdAt));
  }
}, [chatMessages]);








useEffect(() => {
  if (!userId) return;

  socketRef.current = io(`https://be-mobile-mech.fly.dev/api/chat?userId=${userId}`);

  socketRef.current.emit('join_room', { userId, participantId: item._id });

  socketRef.current.on('receive_message', (message) => {
    setMessages(prev => GiftedChat.append(prev, message));
  });

  socketRef.current.on('incoming_call', ({ from, type, channel }) => {
    console.log(`Incoming ${type} call from ${from}`);
    navigation.navigate(type === 'video' ? 'VideoCallScreen' : 'VoiceCallScreen', {
      channelName: channel,
    });
  });

  return () => {
    socketRef.current?.off('receive_message');
    socketRef.current?.off('incoming_call');
    socketRef.current.disconnect();
    socketRef.current = null;
  };
}, [userId]);










  useEffect(() => {
    (async () => {
      await Audio.requestPermissionsAsync();
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    })();
  }, []);


  useEffect(() => {
  return () => {
    if (sound) {
      sound.stopAsync();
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



 




// const onSend = async (newMessages = []) => {
//   const newMessage = newMessages[0];

//   const messageToSend = {
//     text: newMessage.text || '',
//     image: newMessage.image || '',
//     audio: newMessage.audio || '',
//     senderId: userId,
//     participantId: item._id,
//     createdAt: new Date().toISOString(), // Optional depending on backend
//   };

//   setMessages(prev => GiftedChat.append(prev, newMessages));

//   if (socketRef.current) {
//     socketRef.current.emit('send_message', messageToSend);
//   }

//   // OPTIONAL: ask olareign if i should send him the messages
//   // await fetch(`${BASE_URL}/chat/send`, {
//   //   method: 'POST',
//   //   headers: { 'Content-Type': 'application/json' },
//   //   body: JSON.stringify(messageToSend),
//   // });
// };



const uploadFile = async (uri, type) => {
  try {
    const formData = new FormData();
    formData.append('file', {
      uri,
      name: uri.split('/').pop(),
      type: type === 'audio' ? 'audio/mpeg' : 'image/jpeg', // adjust MIME type if needed
    });

    const response = await fetch('https://yourapi.com/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: formData,
    });

    const data = await response.json();

    if (response.ok && data.url) { //confirm this response if its data.url
      return data.url; // public URL of uploaded file
    } else {
      console.error('Upload failed', data);
      return null;
    }
  } catch (error) {
    console.error('Upload error:', error);
    return null;
  }
};







const onSend = async (newMessages = []) => {
  const newMessage = newMessages[0];

  let imageUrl = '';
  let audioUrl = '';

  // Upload image if exists
  if (newMessage.image) {
    imageUrl = await uploadFile(newMessage.image, 'image');
  }

  // Upload audio if exists
  if (newMessage.audio) {
    audioUrl = await uploadFile(newMessage.audio, 'audio');
  }

  // Construct message 
  const messageToSend = {
    text: newMessage.text || '',
    image: imageUrl, // public URL from server
    audio: audioUrl, // public URL from server
    senderId: userId,
    participantId: item._id,
    createdAt: new Date().toISOString(),
  };

  // Show message locally with original URIs while uploading, or replace with URLs
  setMessages(prev => GiftedChat.append(prev, [{
    ...newMessage,
    image: imageUrl || newMessage.image,
    audio: audioUrl || newMessage.audio,
  }]));

  if (socketRef.current) {
    socketRef.current.emit('send_message', messageToSend);
  }
};










  const startRecording = async () => {
    try {
      if (isRecording) {
        console.warn('Already recording');
        return;
      }


      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
    
        shouldDuckAndroid: true,
       
      });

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

            <TouchableOpacity onPress={() => navigation.navigate('AllChat')}>
              <Icon5 name="arrow-back" size={25} style={{ color: 'white' }} />
            </TouchableOpacity>


            <Image source={{ uri: item?.profilePictureUri }} style={{ width: scale(30), height: scale(30), borderRadius: 50 }} />


            <View>
              <Text style={{ color: 'white', fontWeight: 900 }}>{item?.firstName + " " + item?.lastName}</Text>
              <Text style={{ fontSize: scale(9), color: 'whitesmoke' }}>Online</Text>
            </View>

          </View>



          <View style={{ marginTop: scale(50), paddingHorizontal: scale(20), flexDirection: 'row', alignItems: 'center', gap: scale(15) }}>

            <TouchableOpacity
              activeOpacity={0.6}
              // onPress={() => {
              //   const channel = `${userId}_${item._id}`;

              //   socketRef.current?.emit('call_user', {
              //     from: userId,
              //     to: item._id,
              //     type: 'voice',
              //     channel: channel
              //   });

              //   navigation.navigate('VoiceCallScreen', {
              //     channelName: channel
              //   });
              // }}
            >
              <Icon5 name="call" size={20} style={{ color: 'white' }} />
            </TouchableOpacity>


            <TouchableOpacity
              activeOpacity={0.6}
              // onPress={() => {
              //   const channel = `${userId}_${item._id}`;

              //   // Emit socket event to notify other user
              //   socketRef.current?.emit('call_user', {
              //     from: userId,
              //     to: item._id,
              //     type: 'video',
              //     channel: channel
              //   });

              //   // Navigate to video call screen
              //   navigation.navigate('VideoCallScreen', {
              //     channelName: channel
              //   });
              // }}
            >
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