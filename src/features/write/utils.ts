import {launchImageLibrary} from 'react-native-image-picker';
import {UNSPLASH_ACCESS_KEY} from '@env';

const generateRandomImage = async () => {
  try {
    const res = await fetch(
      `https://api.unsplash.com/photos/random?client_id=${UNSPLASH_ACCESS_KEY}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );

    const json = await res.json();
    return (json?.links?.download as string) || null;
  } catch (error) {
    console.error({error});
    return null;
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
    console.error({error});
    return null;
  }
};

export {generateRandomImage, getImageFromGallery};
