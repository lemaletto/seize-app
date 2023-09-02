import {launchImageLibrary} from 'react-native-image-picker';

const generateRandomImage = async () => {
  try {
    const res = await fetch(
      'https://api.unsplash.com/photos/random?client_id=Zz6UKZJ1lWKXmTsHvmfJobp0XQlL4_aFct5TQ6FTIVA',
      {
        method: 'GET', // *GET, POST, PUT, DELETE, etc.
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );

    return await res.json();
  } catch (error) {
    throw error;
  }
};

const getImageFromGallery = async () => {
  try {
    const imageFromLib = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
    });
    if (imageFromLib.assets && imageFromLib.assets[0].uri) {
      return imageFromLib.assets[0].uri;
    }
    return null;
  } catch (error) {
    throw error;
  }
};

export {generateRandomImage, getImageFromGallery};
