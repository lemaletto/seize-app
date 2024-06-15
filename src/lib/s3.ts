import {S3} from 'aws-sdk';
import {ManagedUpload} from 'aws-sdk/clients/s3';
import {AWS_KEY_ID, AWS_SECRET} from '@env';

const s3 = new S3({
  accessKeyId: AWS_KEY_ID || '',
  secretAccessKey: AWS_SECRET || '',
  region: 'eu-west-3',
});

const DEFAULT_IMG_URL =
  'https://seize-content.s3.eu-west-3.amazonaws.com/DEFAULT_TYPEWRITER.jpeg';

const uploadImageFromURI = async (uri: string, userId?: string) => {
  try {
    if (uri === DEFAULT_IMG_URL) {
      throw new Error();
    }
    const response = await fetch(uri);
    const blob = await response.blob();
    const date = Date.now();
    const fileName = `${date}_${userId}.jpeg`;
    const params = {
      Bucket: 'seize-content',
      Key: fileName,
      Body: blob,
      ContentType: 'image/jpeg',
      ACL: 'public-read',
    };

    s3.upload(
      {...params, ContentType: ''},
      function (err: Error, data: ManagedUpload.SendData) {
        if (err) {
          throw err;
        }
        return data.Location;
      },
    );
    return getUrlFromBucket(fileName);
  } catch {
    return 'https://seize-content.s3.eu-west-3.amazonaws.com/DEFAULT_TYPEWRITER.jpeg';
  }
};

const uploadMusicFromURI = async (uri: string, userId: string) => {
  try {
    const response = await fetch(uri);

    const uriArray = uri.split('.');
    const extension = uriArray[uriArray.length - 1];
    const blob = await response.blob();
    const date = Date.now();
    const fileName = `${date}_${userId}.${extension}`;
    const params = {
      Bucket: 'seize-content',
      Key: fileName,
      Body: blob,
      ContentType: 'audio/mpeg',
      ACL: 'public-read',
    };

    s3.upload(
      {...params, ContentType: ''},
      function (err: Error, data: ManagedUpload.SendData) {
        if (err) {
          throw `error uploading audio file : ${err}`;
        }
      },
    );
    return getUrlFromBucket(fileName);
  } catch (err) {
    throw err;
  }
};

const getUrlFromBucket = (fileName: string) => {
  return `https://seize-content.s3.eu-west-3.amazonaws.com/${fileName}`;
};

export {uploadImageFromURI, uploadMusicFromURI};
