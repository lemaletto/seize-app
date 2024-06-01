import React from 'react';
import {FadeIn, FadeOut} from 'react-native-reanimated';
import {LyricsInfos, TypeWriter} from '../components';
import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts/TypeWriterContext';
import {Dimensions, KeyboardAvoidingView, Platform, View} from 'react-native';
import {MotiImage, MotiView} from 'moti';
import tw from 'twrnc';
import {useToast} from '../../../context';

const WriteContainer = () => {
  const {currentStep, lyricsInput} = useTypeWriterContext();
  const {display} = useToast();

  const renderWriteBySteps = () => {
    switch (currentStep) {
      case WriteStepsEnum.WriteASeize:
        return (
          <MotiView entering={FadeIn} exiting={FadeOut}>
            <TypeWriter />
          </MotiView>
        );
      case WriteStepsEnum.SelectInfos:
        return (
          <MotiView entering={FadeIn} exiting={FadeOut}>
            <LyricsInfos />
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
      {renderWriteBySteps()}
    </KeyboardAvoidingView>
  );
};

export default WriteContainer;
