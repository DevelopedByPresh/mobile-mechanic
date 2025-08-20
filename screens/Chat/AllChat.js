import React, {useState, useEffect} from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput } from 'react-native';
import { scale, verticalScale, } from 'react-native-size-matters'
import { StatusBar } from 'expo-status-bar';


import Icon5 from 'react-native-vector-icons/Ionicons'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome5'

import {StartChat, ClearError} from "../../slice/ChatSlice"

import { useSelector, useDispatch } from 'react-redux';

import Toast from 'react-native-toast-message'; 






const chats = [
  // Example chats - replace with your data or empty array to test "No chats"
  {
    id: '1',
    name: 'Alice',
    lastMessage: 'Hey, how are you?',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    id: '2',
    name: 'Bob',
    lastMessage: 'Let’s catch up later.',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
];



const allMechanics = [
  {
    _id: '1',
    roomId:364377383,
    firstName: 'John',
    lastName: 'Doe',
    location: {
      // Lagos coordinates around Ikeja
      coordinates: [3.3421, 6.6018],  // [longitude, latitude]
    },
    profilePictureUri: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    _id: '2',
    firstName: 'Mary',
    lastName: 'Smith',
    location: {
      // Lagos coordinates around Victoria Island
      coordinates: [3.4234, 6.4281],
    },
    profilePictureUri: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
  {
    _id: '3',
    firstName: 'James',
    lastName: 'Brown',
    location: {
      // Lagos coordinates around Lekki
      coordinates: [3.5250, 6.4525],
    },
    profilePictureUri: 'https://randomuser.me/api/portraits/men/3.jpg',
  },
];





const  AllChat = ({ navigation })=> {
  const [loadingUserId, setLoadingUserId] = useState(null)
  const [err, setErr] = useState(null)
  
const [searchQuery, setSearchQuery] = useState('');
const [filteredMechanics, setFilteredMechanics] = useState(allMechanics);
   //  const mechanics = useSelector((state) => state?.instant?.mechanics)

   const dispatch = useDispatch()
   const roomId = useSelector((state)=>state.chat.roomId)
   const loading = useSelector((state)=>state.chat?.loading)
   const error = useSelector((state)=>state.chat?.error)




   useEffect(() => {
  const filtered = allMechanics.filter((item) => {
    const fullName = `${item.firstName} ${item.lastName}`.toLowerCase();
    return fullName.includes(searchQuery.toLowerCase());
  });

  setFilteredMechanics(filtered);
}, [searchQuery]);





     const Clear = () => {
     //  dispatch(ClearError())
       setErr(null)
     }
   
   
   
   
     const showToast = () => {
       Toast.show({
         type: 'error',
         text1: '🚫  error',
         text2:  err,
         position: 'top',
         topOffset: 60,
         onHide: () => Clear()
       });
     }
   
   
     useEffect(() => {
       showToast()
     }, [ err])
   
   
 





   const renderItem = ({ item }) => (
  <TouchableOpacity
  key={item?._id}
    style={styles.chatItem}
  onPress={async () => {
    setLoadingUserId(item?._id)
  try {
    if (item.roomId) {
      // Chat already exists
      navigation.navigate('ChatScreen',item);
    } else {
      // Start new chat and wait for roomId
       await dispatch(StartChat(item._id)).unwrap();  // Get roomId directly

      if (roomId) {
        navigation.navigate('ChatScreen', {
          roomId: roomId,        // use returned roomId
          participant: item,
        });
      } else {
        setErr('Failed to start Chat, Please Try again!')
      }
    }
  } catch (error) {
  
  //  console.error('Error starting chat:', error);
  }
}}

  >
    <Image source={{ uri: item.profilePictureUri }} style={styles.avatar} />
    <View style={styles.chatDetails}>
      <Text style={styles.name}>{item.firstName + ' ' + item?.lastName}</Text>
      {loading && loadingUserId === item?._id ?
      <Text style={styles.lastMessage} numberOfLines={1}>
        starting chat.....  <ActivityIndicator size="10" color="gray" />
      </Text>:

      <Text style={styles.lastMessage} numberOfLines={1}>
        {item.lastMessage || 'Click to start chat'}
      </Text>}
    </View>
  </TouchableOpacity>
);





//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.chatItem}
//       onPress={() => {
//       //  navigation.navigate('ChatScreen', { userId: item.id, userName: item.name });
//         navigation.navigate('ChatScreen', item);
//       }}
//     >
//       <Image source={{ uri: item.profilePictureUri }} style={styles.avatar} />
//       <View style={styles.chatDetails}>
//         <Text style={styles.name}>{item.firstName + ' ' + item?.lastName}</Text>
//         <Text style={styles.lastMessage} numberOfLines={1}>
//           {item.lastMessage || 'click to start chat'}
//         </Text>
//       </View>
//     </TouchableOpacity>
//   );








  return (

    <View style={{flex:1}}>
        <StatusBar style='light' />

      



   <View style={{ height: scale(130), backgroundColor: '#f17a28' }}>

    <View style={{zIndex:999}}>
      { err && <Toast />}
    </View>

    


        <View style={{ paddingHorizontal:scale(20),  marginTop: scale(40),  }}>

            <Text style={{color:'white', fontWeight:800, fontSize:scale(20)}}>Chats</Text>
         


                  <View style={styles.searchContainer}>
                      <TextInput
                          placeholder="Search"
                          style={styles.input}
                          placeholderTextColor="#888"
                            value={searchQuery}
                         onChangeText={(text) => setSearchQuery(text)}
                      />
                    
                          <Icon2 name="search" size={20} color="#888" style={styles.icon} />

                    
                  </View>



       



        </View>




      </View>












    <View style={styles.container}>
      {chats.length === 0 ? (
        <View style={styles.noChatsContainer}>
          <Text style={styles.noChatsText}>No chats</Text>
        </View>
      ) : (
        <FlatList
          data={filteredMechanics}
          keyExtractor={item => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingVertical: 10 }}
        />
      )}
    </View>






  <View>



          <View style={{ marginBottom: scale(60), gap: 20, flexDirection: 'row', justifyContent: 'space-evenly', }}>


            <TouchableOpacity activeOpacity={0.6} onPress={()=>navigation.navigate('CarOwnerDashboard')}>
            <View style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: scale(5), }} >
              <Icon name="home" size={scale(15)} color='gray' />
              <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }} >Home</Text>

            </View>
         </TouchableOpacity>



            <TouchableOpacity onPress={() => navigation.navigate('Services')}>
              <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5) }} >
                <Icon2 name="home-repair-service" size={scale(15)} color="gray" />
                <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Services</Text>

              </View>
            </TouchableOpacity>




             <TouchableOpacity onPress={()=>navigation.navigate('AllChat')}>
               <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5)  }}>
              <Icon2 name="chat" size={scale(15)} color="#f17a28"  />
              <Text style={{ fontSize: scale(10), fontWeight: 600, color:"#f17a28"  }}>Chat</Text>

            </View>

             </TouchableOpacity>
           



            <TouchableOpacity activeOpacity={0.5} onPress={() => navigation.navigate('CarOwnerProfile')}>
              <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: scale(5)  }}>
                <Icon2 name="person" size={scale(15)} color="gray" />
                <Text style={{ fontSize: scale(10), fontWeight: 600, color: 'gray' }}>Profile</Text>

              </View>

            </TouchableOpacity>








          </View>


        </View>



    </View>
  );
}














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
    marginTop:scale(15)
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  icon: {
    marginLeft: 10,
  },





  container: { flex: 1, backgroundColor: '#fff' },
  chatItem: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  chatDetails: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600', marginBottom: 2 },
  lastMessage: { fontSize: 14, color: '#666' },
  noChatsContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  noChatsText: { fontSize: 18, color: '#999' },
});


export default AllChat





















// const [mechanics, setMechanics] = useState([]);
// const [chats, setChats] = useState([]);

// useEffect(() => {
//   async function fetchData() {
//     const [mechanicsRes, chatsRes] = await Promise.all([
//       axios.get('https://your-api.com/api/mechanics?available=true'),
//       axios.get(`https://your-api.com/api/chats?userId=${currentUserId}`)
//     ]);

//     const mechanicsWithLastMessage = mechanicsRes.data.map(mech => {
//       const existingChat = chatsRes.data.find(chat =>
//         chat.receiver.id === mech.id
//       );

//       return {
//         ...mech,
//         roomId: existingChat?.roomId || null,
//         lastMessage: existingChat?.lastMessage || null
//       };
//     });

//     setMechanics(mechanicsWithLastMessage);
//   }

//   fetchData();
// }, []);




// <FlatList
//   data={mechanics}
//   keyExtractor={item => item.id}
//   renderItem={({ item }) => (
//     <TouchableOpacity
//       onPress={() => {
//         if (item.roomId) {
//           navigation.navigate('ChatScreen', { roomId: item.roomId });
//         } else {
//           // Create a chat
//           axios.post('https://your-api.com/api/chat/room', {
//             receiverId: item.id
//           }).then(res => {
//             navigation.navigate('ChatScreen', { roomId: res.data.roomId });
//           });
//         }
//       }}
//       style={styles.chatItem}
//     >
//       <Image source={{ uri: item.avatar }} style={styles.avatar} />
//       <View>
//         <Text style={styles.name}>{item.name}</Text>
//         <Text style={styles.lastMsg} numberOfLines={1}>
//           {item.lastMessage?.text || "Tap to start chat"}
//         </Text>
//       </View>
//     </TouchableOpacity>
//   )}
//   ListEmptyComponent={<Text>No available mechanics</Text>}
// />
