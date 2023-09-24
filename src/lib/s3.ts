import {S3} from 'aws-sdk';
import {ManagedUpload} from 'aws-sdk/clients/s3';

const s3 = new S3({
  accessKeyId: process.env.AWS_KEY_ID || '',
  secretAccessKey: process.env.AWS_SECRET || '',
  region: 'your-region',
});

const uploadImageFromURI = async (uri: string, userId: string) => {
  const response = await fetch(uri);
  const blob = await response.blob();
  const date = Date.now();
  const fileName = `${date}_${userId}.jpg`;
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
};

const getUrlFromBucket = (fileName: string) => {
  return `https://seize-content.s3.eu-west-3.amazonaws.com/${fileName}`;
};

export {uploadImageFromURI};
