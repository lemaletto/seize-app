import AsyncStorage from '@react-native-async-storage/async-storage';

enum StorageKey {
  Token = 'token',
  FirstConnection = 'firstConnection',
  TypeWriterFeatureViewed = 'typeWriterFeatureViewed',
}

const getData = async (type: `${StorageKey}`) => {
  try {
    return await AsyncStorage.getItem(type);
  } catch (error) {
    throw error;
  }
};

const removeData = async (type: `${StorageKey}`) => {
  try {
    return await AsyncStorage.removeItem(type);
  } catch (error) {
    throw error;
  }
};

const storeData = async (type: `${StorageKey}`, value: string) => {
  try {
    const data = await getData(type);
    if (data) {
      await removeData(type);
    }
    await AsyncStorage.setItem(type, value);
  } catch (error) {
    throw error;
  }
};

const getAllKeys = async () => {
  try {
    return await AsyncStorage.getAllKeys();
  } catch (error) {
    throw error;
  }
};

export {storeData, getData, removeData, getAllKeys};
