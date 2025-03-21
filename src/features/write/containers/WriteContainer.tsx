import React, {useEffect} from 'react';
import {FadeIn, FadeOut} from 'react-native-reanimated';
import {LyricsInfos, TypeWriter} from '../components';
import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts/TypeWriterContext';
import {
  Dimensions,
  KeyboardAvoidingView,
  SafeAreaView,
  View,
} from 'react-native';
import {MotiImage, MotiView} from 'moti';
import tw from 'twrnc';
import {useToast, useSound} from '../../../context';
import {RouteProp, useIsFocused, useRoute} from '@react-navigation/native';
import {RootStackParamList} from '../../../navigation';
import {IS_IOS} from '../../../config/constants';
import {client} from '../../../services';
import {
  GetSoundtrackQuery,
  GetSoundtrackQueryVariables,
} from '../../../generated';
import {GET_SOUNDTRACK} from '../../soundtrack/queries';

const WriteContainer = () => {
  const {currentStep, lyricsInput, previousStep, setCurrentLyricsInput} =
    useTypeWriterContext();
  const {display} = useToast();
  const route = useRoute<RouteProp<RootStackParamList, 'WriteScreen'>>();

  const {setSoundtrack, removeTrack} = useSound();
  const isScreenFocused = useIsFocused();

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

        setTimeout(() => setSoundtrack(soundlinkUrl), 1000);
      }
    })();
  }, [route.params?.soundtrackId]);

  useEffect(() => {
    if (lyricsInput.soundtrack) {
      setSoundtrack(lyricsInput.soundtrack);
    }
  }, [lyricsInput.soundtrack]);

  useEffect(() => {
    (async () => {
      if (!isScreenFocused) {
        await removeTrack();
        if (currentStep === WriteStepsEnum.SelectInfos) {
          previousStep();
        }
      }
    })();
  }, [isScreenFocused]);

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
      <SafeAreaView className="flex-1">{renderWriteBySteps()}</SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default WriteContainer;
