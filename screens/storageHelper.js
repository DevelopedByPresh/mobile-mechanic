 import AsyncStorage from "@react-native-async-storage/async-storage";



 export const StoreData = async (key, value)=>{

    try{
        await AsyncStorage.setItem(key, value)
    }

    catch(error){
        console.log(error, 'error saving data')
    }

 }



 export const GetData = async (key)=>{

    try{
        const value =  await AsyncStorage.getItem(key)

        if(value !==null){
            return value
        }
    }

    catch(error){
        console.log(error, 'error getting data')
    }

 }




 