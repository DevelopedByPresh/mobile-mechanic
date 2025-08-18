// VideoCallScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import RtcEngine, { RtcLocalView, RtcRemoteView, VideoRenderMode } from 'react-native-agora';

const APP_ID = '5d4cc3de1a9e480d8ef7627e5afd6a94'

const VideoCallScreen = ({ route, navigation }) => {
  const { channelName } = route.params;
  const [engine, setEngine] = useState(null);
  const [joined, setJoined] = useState(false);
  const [peerIds, setPeerIds] = useState([]);

  useEffect(() => {
    const init = async () => {
      const rtcEngine = await RtcEngine.create(APP_ID);
      setEngine(rtcEngine);

      await rtcEngine.enableVideo();

      rtcEngine.addListener('UserJoined', (uid) => {
        if (!peerIds.includes(uid)) setPeerIds(prev => [...prev, uid]);
      });

      rtcEngine.addListener('UserOffline', (uid) => {
        setPeerIds(prev => prev.filter(id => id !== uid));
      });

      rtcEngine.addListener('JoinChannelSuccess', () => {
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
        <RtcLocalView.SurfaceView style={styles.fullScreen} channelId={channelName} renderMode={VideoRenderMode.Hidden} />
      ) : (
        <Text>Joining...</Text>
      )}
      {peerIds.map(uid => (
        <RtcRemoteView.SurfaceView
          key={uid}
          style={styles.remote}
          uid={uid}
          channelId={channelName}
          renderMode={VideoRenderMode.Hidden}
          zOrderMediaOverlay={true}
        />
      ))}

      <Button title="End Call" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  fullScreen: { flex: 1 },
  remote: { width: 100, height: 150, position: 'absolute', top: 10, right: 10 }
});

export default VideoCallScreen;
