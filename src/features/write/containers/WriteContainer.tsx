import React, {useEffect, useState} from 'react';
import {FadeIn, FadeOut} from 'react-native-reanimated';
import {LyricsInfos, TypeWriter} from '../components';
import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts/TypeWriterContext';
import {Dimensions, KeyboardAvoidingView, View} from 'react-native';
import {MotiImage, MotiView} from 'moti';
import tw from 'twrnc';
import {useToast} from '../../../context';
import {useSound} from '../../../hooks';
import {useRoute} from '@react-navigation/native';
import {RootParamProp} from '../../../types';
import {IS_IOS} from '../../../config/constants';
import {client} from '../../../services';
import {
  GetSoundtrackQuery,
  GetSoundtrackQueryVariables,
} from '../../../generated';
import {GET_SOUNDTRACK} from '../../soundtrack/queries';

const WriteContainer = () => {
  const {currentStep, lyricsInput, setCurrentLyricsInput} =
    useTypeWriterContext();
  const {display} = useToast();
  const [soundLink, setSoundLink] = useState('');
  const route = useRoute<RootParamProp>();

  const {
    isPlaying,
    duration,
    initializeSound,
    playPause,
    resetTrack,
    removeTrack,
  } = useSound({title: lyricsInput.title, setSoundLink});

  useEffect(() => {
    (async () => {
      if (route.params?.soundtrackId) {
        setCurrentLyricsInput('soundtrackId', route.params.soundtrackId);
        const {data} = await client.query<
          GetSoundtrackQuery,
          GetSoundtrackQueryVariables
        >({
          query: GET_SOUNDTRACK,
          variables: {
            id: route.params.soundtrackId,
          },
        });

        const soundlinkUrl = data.getSoundtrack?.url;
        if (!soundlinkUrl) {
          return display('error', 'This soundtrack cannot be used');
        }
        setSoundLink(soundlinkUrl);
      }
    })();
  }, [route.params?.soundtrackId]);

  useEffect(() => {
    if (lyricsInput.soundtrack) {
      setSoundLink(lyricsInput.soundtrack);
    }
  }, [lyricsInput.soundtrack]);

  useEffect(() => {
    if (soundLink && !isPlaying) {
      (async () => {
        try {
          await initializeSound(soundLink);
        } catch (err) {
          console.error(err);
          setSoundLink('');
          display('error', 'Cannot use this instrumental..');
        }
      })();
    }
  }, [soundLink]);

  const renderWriteBySteps = () => {
    switch (currentStep) {
      case WriteStepsEnum.WriteASeize:
        return (
          <MotiView entering={FadeIn} exiting={FadeOut}>
            <TypeWriter
              soundLink={soundLink}
              setSoundLink={setSoundLink}
              duration={duration}
              isPlaying={isPlaying}
              playPause={playPause}
              removeTrack={removeTrack}
              resetTrack={resetTrack}
            />
          </MotiView>
        );
      case WriteStepsEnum.SelectInfos:
        return (
          <MotiView entering={FadeIn} exiting={FadeOut}>
            <LyricsInfos
              soundLink={soundLink}
              duration={duration}
              isPlaying={isPlaying}
              playPause={playPause}
              removeTrack={removeTrack}
              resetTrack={resetTrack}
            />
          </MotiView>
        );
      default:
        return <></>;
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={IS_IOS ? 'padding' : 'height'}
      style={{flex: 1, height: '100%'}}>
      <View
        style={tw`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0 bg-black`}
      />
      <MotiImage
        style={tw`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0`}
        onError={() => {
          display(
            'error',
            'Impossible de récupérer cette image',
            'Veuillez en sélectionner une autre',
          );
        }}
        source={{uri: lyricsInput.picture}}
        resizeMode="cover"
        from={{opacity: 0}}
        animate={{opacity: 0.9}}
        blurRadius={20}
        transition={{
          type: 'timing',
          duration: 200,
        }}
      />
      <View>{renderWriteBySteps()}</View>
    </KeyboardAvoidingView>
  );
};

export default WriteContainer;
