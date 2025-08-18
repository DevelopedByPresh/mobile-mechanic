// VoiceCallScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, ActivityIndicator } from 'react-native';
import RtcEngine from 'react-native-agora';

const APP_ID = '5d4cc3de1a9e480d8ef7627e5afd6a94'

const VoiceCallScreen = ({ route, navigation }) => {
  const { channelName } = route.params;
  const [engine, setEngine] = useState(null);
  const [joined, setJoined] = useState(false);
  const [peerIds, setPeerIds] = useState([]);

  useEffect(() => {
    const init = async () => {
      const rtcEngine = await RtcEngine.create(APP_ID);
      await rtcEngine.enableAudio();

      setEngine(rtcEngine);

      rtcEngine.addListener('UserJoined', (uid) => {
        console.log('UserJoined', uid);
        if (!peerIds.includes(uid)) setPeerIds(prev => [...prev, uid]);
      });

      rtcEngine.addListener('UserOffline', (uid) => {
        console.log('UserOffline', uid);
        setPeerIds(prev => prev.filter(id => id !== uid));
      });

      rtcEngine.addListener('JoinChannelSuccess', (channel, uid, elapsed) => {
        console.log('JoinChannelSuccess', channel, uid);
        setJoined(true);
      });

      await rtcEngine.joinChannel(null, channelName, null, 0);
    };

    init();

    return () => {
      if (engine) {
        engine.leaveChannel();
        engine.destroy();
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      {joined ? (
        <View>
          <Text style={styles.heading}>🔊 Voice Call Ongoing</Text>
          {peerIds.length === 0 ? (
            <Text style={styles.status}>Waiting for participant to join...</Text>
          ) : (
            <Text style={styles.status}>Connected!</Text>
          )}
        </View>
      ) : (
        <ActivityIndicator size="large" color="#f17a28" />
      )}

      <View style={styles.endButton}>
        <Button
          title="End Call"
          color="red"
          onPress={() => navigation.goBack()}
        />
      </View>
    </View>
  );
};

export default VoiceCallScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24
  },
  heading: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 20,
    color: '#333',
  },
  status: {
    fontSize: 16,
    marginTop: 10,
    color: '#666'
  },
  endButton: {
    position: 'absolute',
    bottom: 50,
    width: '80%',
  }
});
