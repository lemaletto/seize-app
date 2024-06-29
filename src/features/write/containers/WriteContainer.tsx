import React, {useEffect, useState} from 'react';
import {FadeIn, FadeOut} from 'react-native-reanimated';
import {LyricsInfos, TypeWriter} from '../components';
import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts/TypeWriterContext';
import {Dimensions, KeyboardAvoidingView, Platform, View} from 'react-native';
import {MotiImage, MotiView} from 'moti';
import tw from 'twrnc';
import {useToast} from '../../../context';
import {useSound} from '../../../hooks';
import {useRoute} from '@react-navigation/native';
import {RootParamProp} from '../../../types';

const WriteContainer = () => {
  const {currentStep, lyricsInput} = useTypeWriterContext();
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
    console.log(route.params);
    if (route.params?.soundtrackUrl) {
      setSoundLink(route.params.soundtrackUrl);
    }
  }, [route.params?.soundtrackUrl]);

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

  useEffect(() => {
    if (soundLink && !isPlaying) {
      (async () => {
        try {
          await initializeSound(soundLink);
        } catch {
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
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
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
      <View className="mt-6">{renderWriteBySteps()}</View>
    </KeyboardAvoidingView>
  );
};

export default WriteContainer;
