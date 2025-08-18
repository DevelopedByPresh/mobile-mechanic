


import MenuDrawer from 'react-native-side-drawer'

import { React, useState, useRef, useEffect, useCallback, useMemo } from 'react'

import { useNavigation } from '@react-navigation/native';

import { View, Animated, TouchableWithoutFeedback, Keyboard, KeyboardAvoidingView, Pressable, Platform, Alert, Button, ImageBackground, Modal, ActivityIndicator, Text, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, StyleSheet } from "react-native"

import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/FontAwesome6'
import SelectDropdown from 'react-native-select-dropdown'
import * as ImagePicker from 'expo-image-picker';

import { StatusBar } from 'expo-status-bar';

import { ClearMessage, ClearError, loading, GetUserVehicles, RegisterInstantService } from "../../slice/InstantServiceSlice"
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import placeholderImage from "../../images/profile.png"
import placeholderWorkImage from "../../images/gallery-import.png"

import * as Location from 'expo-location';


import { jwtDecode } from "jwt-decode";

import { useNetInfo, NetInfoState } from "@react-native-community/netinfo";




import { scale, verticalScale, } from 'react-native-size-matters'





import Toast from 'react-native-toast-message';






const InstantServices = () => {

    const navigation = useNavigation();
    const internetState = useNetInfo();
    const dispatch = useDispatch()
    const mapRef = useRef(null);
    const sheetRef = useRef(null);




    useEffect(() => {
        dispatch(GetUserVehicles())
    }, [])




    const vehicles = useSelector((state) => state?.instant?.vehicles)
    const loading = useSelector((state) => state?.instant?.loading)
    const error = useSelector((state) => state?.instant?.error)
    const message = useSelector((state) => state?.instant?.message)

    const mechanics = useSelector((state) => state?.instant?.mechanics)













    const linePosition = useRef(new Animated.Value(-1)).current;
    const [screenWidth, setScreenWidth] = useState(Dimensions.get('window').width)
    const [value, onChangeText] = useState('');
    const [workImages1, setWorkImages1] = useState('');
    const [workImages2, setWorkImages2] = useState('');
    const [workImages3, setWorkImages3] = useState('');
    const [workImages4, setWorkImages4] = useState('');
    const [workImages5, setWorkImages5] = useState('');



    const [location, setLocation] = useState({})
    const [status, requestPermission] = Location.useBackgroundPermissions();
    const [vehicleId, setVehicleId] = useState('')

    const [serviceType, setServiceType] = useState('')
    const [modalVisible, setModalVisible] = useState(false);
    const [checkMec, setCheckMech] = useState('')



    const WorkImageSource1 = workImages1 ? { uri: workImages1 } : placeholderWorkImage;
    const WorkImageSource2 = workImages2 ? { uri: workImages2 } : placeholderWorkImage;
    const WorkImageSource3 = workImages3 ? { uri: workImages3 } : placeholderWorkImage;
    const WorkImageSource4 = workImages4 ? { uri: workImages4 } : placeholderWorkImage;
    const WorkImageSource5 = workImages5 ? { uri: workImages5 } : placeholderWorkImage;






    const items = [
        { name: 'Engine Repair & Maintenance', id: 1 },
        { name: 'Transmission Services', id: 2 },
        { name: 'Brake Services', id: 3 },
        { name: 'Suspension & Steering', id: 4 },
        { name: 'Air Conditioning & Heating', id: 5 },
        { name: 'Exhaust System Services', id: 6 },
        { name: 'Tyre & Wheel Services', id: 7 },
        { name: 'Body & Paint Services', id: 8 },
        { name: 'Diagnostic Services', id: 9 },
        { name: 'Glass & Windshield Repair', id: 10 },
        { name: 'Routine Maintenance', id: 11 },
        { name: 'Fuel System Services', id: 12 },
        { name: 'Electrical System Services', id: 13 },
        { name: 'Others', id: 14 },
    ];










    const RequestInstantService = async () => {

        const permissionGranted = await RequestPermission();
        if (!permissionGranted) return;


        let currentLocation = await Location.getCurrentPositionAsync({});
        setLocation(currentLocation);

        const userId = await AsyncStorage.getItem('userID');

        const data = {
            vehicleId,
            serviceType,
            description: value,
            userId,
            photos: [
                WorkImageSource1?.uri || "",
                WorkImageSource2?.uri || "",
                WorkImageSource3?.uri || "",
                WorkImageSource4?.uri || "",
                WorkImageSource5?.uri || ""
            ],
            requestType: "instant",
            status: "pending",
            requestLocation: {
                type: "Point",
                coordinates: [currentLocation.coords.latitude, currentLocation.coords.longitude]
            }
        };

        dispatch(RegisterInstantService(data));
    }








    async function RequestPermission() {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);

            return true;
        } else {
            Alert.alert(
                "Location permission denied!",
                "This app requires Location  permission.",
                [{ text: "Okay" }

                ]
            );
            return false;
        }
    }







    useEffect(() => {

        RequestPermission();



    }, [])



    // this right here keeps your location state always updated as the device moves because i always need users location updated

    useEffect(() => {
        let subscriber;
        async function startWatching() {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') return;

            subscriber = await Location.watchPositionAsync(
                { accuracy: Location.Accuracy.High, distanceInterval: 10 },
                (loc) => {
                    setLocation(loc);
                }
            );
        }

        startWatching();

        return () => {
            if (subscriber) subscriber.remove();
        };
    }, []);
















    const PickWorkeAsync1 = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setWorkImages1(result.assets[0].uri);


        } else {
            console.log('You did not select any image.');
        }
    };



    const PickWorkeAsync2 = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setWorkImages2(result.assets[0].uri);


        } else {
            console.log('You did not select any image.');
        }
    };




    const PickWorkeAsync3 = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setWorkImages3(result.assets[0].uri);

        } else {
            console.log('You did not select any image.');
        }
    };


    const PickWorkeAsync4 = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setWorkImages4(result.assets[0].uri);
            console.log(result)

        } else {
            console.log('You did not select any image.');
        }
    };




    const PickWorkeAsync5 = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setWorkImages5(result.assets[0].uri);

        } else {
            console.log('You did not select any image.');
        }
    };









    useEffect(() => {

        if (modalVisible) {
            Animated.loop(
                Animated.timing(linePosition, {
                    toValue: 1, // Move to the end of the container
                    duration: 1200,
                    useNativeDriver: false, // Required for non-view properties
                }),
            ).start();

        }





    }, [modalVisible])







    const RemoveError = () => {
        dispatch(ClearError())
        setCheckMech('')
    }




    const Success = () => {

        if (message) {
            dispatch(ClearMessage())
            setModalVisible(true)


            setTimeout(() => {

                if (mechanics?.length === 0) {
                    setCheckMech('No Mechanic Found')
                    setModalVisible(false)
                } else {
                    setModalVisible(false)
                    navigation.navigate('Mechanics')
                    setCheckMech('')
                }

            }, 5000);

        }

    }



    const showSuccessToast = () => {
        Toast.show({
            type: 'success',
            text1: '✅  Successful',
            text2: 'Instant Service Created Successfully',
            position: 'top',
            topOffset: 80,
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
            text2: error || checkMec,
            position: 'top',
            topOffset: 80,
            onHide: () => RemoveError(),
        });
    }


    useEffect(() => {
        showErrorToast()
    }, [error, checkMec])




















    return (




        <View style={{ flex: 1 }}>

            <StatusBar style='dark' />



            <View style={{ height: scale(120), backgroundColor: 'whitesmoke' }}>


                <View style={{ zIndex: 999, }}>
                    {error || checkMec ? <Toast /> : ""}

                    {message ? <Toast /> : ""}

                </View>



                <TouchableOpacity activeOpacity={0.7}>
                    <Icon2 name="arrow-back" size={scale(25)} style={{ paddingHorizontal: scale(20), marginTop: scale(40) }} onPress={() => navigation.navigate('CarOwnerDashboard')} />

                </TouchableOpacity>

                <View style={{ marginTop: scale(10), paddingHorizontal: scale(20) }}>

                    <Text style={{ fontSize: scale(13), fontWeight: 500, }}>Instant Services</Text>

                    <Text style={{ fontSize: scale(9), fontWeight: 400, marginTop: scale(5) }}>Provide the necessary information to get instant assistance.</Text>



                </View>


            </View>






            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    Alert.alert('Modal has been closed.');
                    setModalVisible(!modalVisible);
                }}>
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>

                        <View style={styles.LoadingContainer}>
                            <Animated.View
                                style={[
                                    styles.line,
                                    {
                                        transform: [{
                                            translateX: linePosition.interpolate({
                                                inputRange: [-1, 1],
                                                outputRange: ['-100%', '500%'],
                                            })
                                        }],
                                    },
                                ]}
                            />
                        </View>
                        <Text style={{ marginTop: scale(15), fontSize: scale(11), fontWeight: 500 }}>Finding Mechanic</Text>
                        <Text style={{ marginTop: scale(10), fontSize: scale(10), fontWeight: 400 }}>let's match you to Mechanics that fits your request.</Text>


                    </View>
                </View>
            </Modal>

















            <ScrollView showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>



                <View style={{ marginTop: scale(10), paddingHorizontal: scale(20) }} >



                    <View style={{ paddingHorizontal: 5 }}>

                        <View style={{ marginTop: scale(10) }}>
                            <Text style={{ marginLeft: scale(5), paddingVertical: scale(10), fontWeight: scale(300), fontSize: scale(9), }}>Which car requires a service</Text>

                            <SelectDropdown
                                data={vehicles}
                                onSelect={(selectedItem, index) => {

                                    setVehicleId(selectedItem._id)
                                }}
                                renderButton={(selectedItem, isOpened) => {
                                    return (
                                        <View style={styles.dropdownButtonStyle}>
                                            <Text style={styles.dropdownButtonTxtStyle}>
                                                {(selectedItem && selectedItem.type) || 'Select Car'}
                                            </Text>
                                            <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
                                        </View>
                                    );
                                }}
                                renderItem={(item, index, isSelected) => {
                                    return (
                                        <View style={{ ...styles.dropdownItemStyle, ...(isSelected && { backgroundColor: '#D2D9DF' }) }}>
                                            <Text style={styles.dropdownItemTxtStyle}>{item.type}</Text>
                                        </View>
                                    );
                                }}
                                showsVerticalScrollIndicator={false}
                                dropdownStyle={styles.dropdownMenuStyle}
                            />

                        </View>







                        <View style={{ marginTop: scale(10) }}>
                            <Text style={{ marginLeft: scale(5), paddingVertical: scale(10), fontWeight: scale(300), fontSize: scale(9), marginTop: scale(5) }}>Type of service Required</Text>

                            <SelectDropdown
                                data={items}
                                onSelect={(selectedItem, index) => {

                                    setServiceType(selectedItem.name)

                                }}
                                renderButton={(selectedItem, isOpened) => {
                                    return (
                                        <View style={styles.dropdownButtonStyle}>
                                            <Text style={styles.dropdownButtonTxtStyle}>
                                                {(selectedItem && selectedItem.name) || 'Select Service'}
                                            </Text>
                                            <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
                                        </View>
                                    );
                                }}
                                renderItem={(item, index, isSelected) => {
                                    return (
                                        <View style={{ ...styles.dropdownItemStyle, ...(isSelected && { backgroundColor: '#D2D9DF' }) }}>
                                            <Text style={styles.dropdownItemTxtStyle}>{item.name}</Text>
                                        </View>
                                    );
                                }}
                                showsVerticalScrollIndicator={false}
                                dropdownStyle={styles.dropdownMenuStyle}
                            />

                        </View>




                        <View style={{ marginTop: scale(5) }}>
                            <Text style={{ paddingHorizontal: scale(5), fontWeight: 400, fontSize: scale(9), marginTop: scale(15) }}>Description</Text>

                            <SafeAreaView style={{ marginTop: scale(5), borderBottomColor: '#000', borderColor: 'gray', width: scale(300), borderRadius: 15, height: scale(120), borderWidth: 1, }}>

                                <TextInput
                                    editable
                                    multiline
                                    numberOfLines={4}
                                    maxLength={100}
                                    onChangeText={text => onChangeText(text)}
                                    value={value}
                                    style={{ padding: scale(13), borderColor: 'gray' }}
                                    placeholder='Describe your car issue.....'
                                />
                            </SafeAreaView>


                        </View>







                        <Text style={{ marginLeft: scale(7), fontWeight: 400, fontSize: scale(9), marginTop: scale(25) }}>Add Photos (Optional)</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: scale(20), marginTop: scale(10), }}>


                            <TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync1}>

                                <View style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 1, marginTop: scale(5), width: scale(55), height: scale(55), borderStyle: 'dashed', borderColor: 'black' }}>
                                    <Image source={WorkImageSource1} style={workImages1 ? styles.workImage : styles.placeholderWorkImage} />

                                    {workImages1 ?
                                        <Icon2 onPress={() => setWorkImages1('')} name="cancel" size={scale(20)} style={{ position: 'absolute', top: scale(-10), left: scale(42) }} /> : ""}


                                </View>
                            </TouchableOpacity>




                            <TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync2}>

                                <View style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 1, marginTop: scale(5), width: scale(55), height: scale(55), borderStyle: 'dashed', borderColor: 'black' }}>
                                    <Image source={WorkImageSource2} style={workImages2 ? styles.workImage : styles.placeholderWorkImage} />

                                    {workImages2 ?
                                        <Icon2 onPress={() => setWorkImages2('')} name="cancel" size={scale(20)} style={{ position: 'absolute', top: scale(-10), left: scale(42) }} /> : ""}




                                </View>
                            </TouchableOpacity>



                            <TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync3}>

                                <View style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 1, marginTop: scale(5), width: scale(55), height: scale(55), borderStyle: 'dashed', borderColor: 'black' }}>
                                    <Image source={WorkImageSource3} style={workImages3 ? styles.workImage : styles.placeholderWorkImage} />
                                    {workImages3 ?
                                        <Icon2 onPress={() => setWorkImages3('')} name="cancel" size={scale(20)} style={{ position: 'absolute', top: scale(-10), left: scale(42) }} /> : ""}




                                </View>
                            </TouchableOpacity>



                            <TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync4}>

                                <View style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 1, marginTop: scale(5), width: scale(55), height: scale(55), borderStyle: 'dashed', borderColor: 'black' }}>
                                    <Image source={WorkImageSource4} style={workImages4 ? styles.workImage : styles.placeholderWorkImage} />

                                    {workImages4 ?
                                        <Icon2 onPress={() => setWorkImages4('')} name="cancel" size={scale(20)} style={{ position: 'absolute', top: scale(-10), left: scale(42) }} /> : ""}




                                </View>
                            </TouchableOpacity>



                            <TouchableOpacity activeOpacity={0.8} onPress={PickWorkeAsync5}>

                                <View style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', borderWidth: 1, marginTop: scale(5), width: scale(55), height: scale(55), borderStyle: 'dashed', borderColor: 'black' }}>
                                    <Image source={WorkImageSource5} style={workImages5 ? styles.workImage : styles.placeholderWorkImage} />

                                    {workImages5 ?
                                        <Icon2 onPress={() => setWorkImages5('')} name="cancel" size={scale(20)} style={{ position: 'absolute', top: scale(-10), left: scale(42) }} /> : ""}




                                </View>
                            </TouchableOpacity>



                        </View>
                        <Text style={{ paddingHorizontal: scale(6), marginTop: scale(5), color: 'gray', fontSize: scale(9) }}>Supports JPEG, JPG & PNG</Text>








                        <View style={{ display: 'flex', marginTop: scale(20), justifyContent: 'center', flexDirection: 'row', gap: 15, alignItems: 'center', alignSelf: 'center' }}>




                            <TouchableOpacity activeOpacity={0.7} onPress={RequestInstantService}>
                                <View style={styles.buttons2}>
                                    <Text style={{ color: 'white', fontSize: scale(13), fontWeight: 500 }}>{loading ? <ActivityIndicator size="small" color="white" /> : 'Create Instant Request'}</Text>
                                </View>
                            </TouchableOpacity>

                        </View>







                    </View>





                </View>


            </ScrollView>
























            <View style={{ height: scale(40) }}></View>









        </View>





    )
}







const styles = StyleSheet.create({




    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    modalView: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 35,
        width: scale(270),
        height: scale(150),
        // alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2,
    },
    buttonOpen: {
        backgroundColor: '#F194FF',
    },
    buttonClose: {
        backgroundColor: '#2196F3',
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },




    LoadingContainer: {
        width: scale(230),
        height: 5,
        backgroundColor: '#eee',
        overflow: 'hidden',
    },
    line: {
        height: '100%',
        width: scale(120),
        backgroundColor: '#f17a28',
        // position: 'absolute',
    },














    input: {
        height: scale(58),
        width: scale(300),
        borderRadius: 10,
        paddingLeft: 10,
        borderColor: 'gray',
        marginTop: scale(8),
        borderWidth: 1,





    },



    placeholderWorkImage: {
        width: scale(20),
        height: scale(20)

    },



    workImage: {
        width: scale(55),
        height: scale(55),
        resizeMode: 'cover',


    },

    dropdownButtonStyle: {
        width: scale(300),
        justifyContent: 'center',
        textAlign: 'center',
        height: scale(40),
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: scale(12),
        marginTop: scale(-4),
        borderWidth: 0.2,
        backgroundColor: 'white',
        elevation: 5,
        borderColor: 'gray'
    },
    dropdownButtonTxtStyle: {
        flex: 1,
        fontSize: scale(10),
        fontWeight: '400',
        color: 'black',
    },
    dropdownButtonArrowStyle: {
        fontSize: scale(20),
    },
    dropdownButtonIconStyle: {
        fontSize: scale(20),
        marginRight: 8,
    },
    dropdownMenuStyle: {
        backgroundColor: '#E9ECEF',
        borderRadius: 8,
    },
    dropdownItemStyle: {
        width: '100%',
        flexDirection: 'row',
        paddingHorizontal: 12,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 8,
    },
    dropdownItemTxtStyle: {
        flex: 1,
        fontSize: 18,
        fontWeight: '500',
        color: '#151E26',
    },
    dropdownItemIconStyle: {
        fontSize: 28,
        marginRight: 8,
    },




    textColor1: {
        fontSize: scale(14),
        fontWeight: 700,
        color: '#f17a28'


    },

    textColor2: {
        fontSize: scale(14),
        fontWeight: 700,
        color: 'white'



    },








    btn: {
        height: scale(40),
        width: scale(230),
        backgroundColor: 'transparent',
        marginTop: scale(25),
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#f17a28',
        borderWidth: 1,



    },


    btn2: {
        height: scale(40),
        color: 'white',
        width: scale(230),
        backgroundColor: '#f17a28',
        marginTop: scale(40),
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'


    },







    buttons: {
        height: scale(40),
        width: scale(150),
        backgroundColor: 'transparent',
        marginTop: scale(25),
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#f17a28',
        borderWidth: 1,



    },


    buttons2: {
        height: scale(50),
        color: 'white',
        width: scale(280),
        backgroundColor: '#f17a28',
        marginTop: scale(45),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center'


    },




    container2: {
        flex: 1,
        // paddingTop: 200,

    },
    contentContainer: {
        flex: 1,
        padding: 14,
        zIndex: 1
        //  alignItems: 'center',
    },



    container1: {
        flex: 1,

    },
    map: {
        flex: 1
    },


    placeholderImage: {
        width: 30,
        height: 30
    },


    container: {
        flex: 1,
    },
    animatedBox: {

        backgroundColor: "white",
        height: '150%',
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
        position: 'absolute',
        bottom: 0,
    },



});


export default InstantServices