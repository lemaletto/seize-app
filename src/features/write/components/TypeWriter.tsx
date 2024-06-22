import React, {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import {FlatList} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import {View} from 'react-native';
import tw from 'twrnc';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {
  Text,
  Button,
  Input,
  Gutter,
  HideKeyboard,
} from '../../../theme/components';
import {useActionSheet, useToast} from '../../../context';
import WriteMachineActionSheet, {
  ActionSelectionType,
} from './WriteMachineActionSheet';
import {useDraft, useTypeWriter} from '../hooks';
import {useTypeWriterContext} from '../contexts';
import {generateRandomImage, getImageFromGallery} from '../utils';
import {useMe} from '../../../hooks';
import {CreateLyricsInput, Draft} from '../../../generated';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import DraftActionSheet from './DraftActionSheet';

type Props = {
  soundLink: string;
  setSoundLink: Dispatch<SetStateAction<string>>;
  isPlaying: boolean;
  duration: number;
  initializeSound: (soundLink: string) => Promise<void>;
  playPause: () => Promise<void>;
  resetTrack: () => Promise<void>;
  removeTrack: () => Promise<void>;
};
const TypeWriter = ({
  soundLink,
  setSoundLink,
  duration,
  initializeSound,
  isPlaying,
  playPause,
  removeTrack,
  resetTrack,
}: Props) => {
  const {lyricsInput, setCurrentLyricsInput, nextStep, reset} =
    useTypeWriterContext();
  const {
    editLine,
    handleKeyPressed,
    nextLine,
    selectLine,
    setTextLines,
    handleCopyPaste,
    textLines,
    refs,
  } = useTypeWriter({lyricsInputText: lyricsInput.text});

  const {addDraftLoading, saveOrUpdateDraft, updateDraftLoading} = useDraft({
    lyricsInput,
    setCurrentLyricsInput,
    textLines,
  });

  const {display} = useToast();
  const {me} = useMe();

  const ctaActionSheetRef = useRef<BottomSheetModal>(null);
  const draftActionSheetRef = useRef<BottomSheetModal>(null);
  const {showActionSheet, hideActionSheet} = useActionSheet();

  const {bottom: bottomInset, top: topInset} = useSafeAreaInsets();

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
        } catch {
          setSoundLink('');
          display('error', 'Cannot use this instrumental..');
        }
      })();
    }
  }, [soundLink]);

  const handleDocumentSelection = useCallback(async () => {
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
        type: [DocumentPicker.types.audio],
      });
      if (response[0] && response[0].uri) {
        setSoundLink(response[0].uri);
        setCurrentLyricsInput('soundtrack', response[0].uri);
      }
    } catch (err: any) {
      if (err?.message && err.message.includes('canceled the document')) {
        return;
      }
      display('warning', 'An Error Occured', 'Cannot add this instrumental');
    }
  }, []);

  const complete = async (): Promise<void> => {
    try {
      setCurrentLyricsInput('text', textLines);
      nextStep();
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  const changeTitle = (text: string) => {
    setCurrentLyricsInput('title', text);
  };

  const handleActions = async (type: ActionSelectionType) => {
    switch (type) {
      case 'draft':
        hideActionSheet();
        await new Promise(res => setTimeout(res, 750));
        openDraftActionSheet();
        return;
      case 'image':
        const imageFromLib = await getImageFromGallery();
        if (imageFromLib) {
          setCurrentLyricsInput('picture', imageFromLib);
        }
        break;
      case 'randomImage':
        const imageGenerated = await generateRandomImage();
        if (imageGenerated) {
          setCurrentLyricsInput('picture', imageGenerated || '');
        }
        break;
      case 'music':
        await handleDocumentSelection();
        break;
      default:
        break;
    }

    hideActionSheet();
  };

  const openCTA = () => {
    showActionSheet(
      ctaActionSheetRef.current,
      <WriteMachineActionSheet actions={handleActions} />,
    );
  };

  const selectDraft = (draft: Draft) => {
    setTextLines(draft.text);
    reset(draft as unknown as CreateLyricsInput);

    hideActionSheet();
  };

  const openDraftActionSheet = () => {
    showActionSheet(
      draftActionSheetRef.current,
      <DraftActionSheet onSelectDraft={selectDraft} />,
    );
  };

  const getSavedDisabledState = () => {
    return textLines.length <= 5 || !!!lyricsInput.title;
  };

  const getDraftDisabledState = () => {
    return (
      !!!lyricsInput.title ||
      addDraftLoading ||
      updateDraftLoading ||
      textLines.length === 0 ||
      textLines[0].line === ''
    );
  };

  const onSaveOrUpdateDraft = async () => {
    // await removeTrack();
    await saveOrUpdateDraft(!!lyricsInput.id);
  };

  const renderHeader = () => {
    return (
      <View style={tw`gap-3`}>
        <View style={tw`flex-row justify-end items-center gap-4`}>
          <Button
            disabled={getSavedDisabledState()}
            iconSize={15}
            style="w-9 h-9 rounded-full"
            variant="primary"
            onPress={complete}
            icon="check"
          />
          <Button
            disabled={getDraftDisabledState()}
            iconSize={15}
            style="w-9 h-9 rounded-full"
            variant="quiet"
            onPress={onSaveOrUpdateDraft}
            loading={addDraftLoading || updateDraftLoading}
            icon="pencil"
          />
          <Button
            iconSize={15}
            style="w-9 h-9 rounded-full"
            variant="quiet"
            onPress={openCTA}
            icon="threeDots"
          />
        </View>
        <Text type="semiBold" style="text-2xl flex-1 text-center">
          {me.artistName}
        </Text>

        {soundLink && duration ? (
          <Text style="text-center">
            {Math.floor(duration / 60)}:{Math.floor(duration % 60)}
          </Text>
        ) : (
          <></>
        )}

        <View style={tw`flex-1 flex-row`} />
        {soundLink ? (
          <View style={tw`flex-row`}>
            <Button
              variant="ghost"
              onPress={resetTrack}
              style="flex-1"
              icon="skipBack"
            />

            <Button
              variant="ghost"
              onPress={playPause}
              style="flex-1"
              icon={isPlaying ? 'pause' : 'playOutline'}
            />
            <Button
              icon="square"
              variant="ghost"
              onPress={removeTrack}
              style="flex-1"
            />
          </View>
        ) : (
          <></>
        )}
        <View style={tw`mt-2 mb-10`}>
          <Input
            autoCapitalize="sentences"
            variant="tertiary"
            value={lyricsInput.title}
            onChangeText={changeTitle}
            key="line"
            placeholder="Votre titre..."
          />
        </View>
      </View>
    );
  };

  return (
    <Gutter>
      <HideKeyboard>
        <View style={tw`flex-1 gap-3 mt-[${topInset}]px`}>
          <View style={tw`flex-1`}>
            <FlatList
              showsVerticalScrollIndicator={false}
              scrollEnabled
              ListHeaderComponent={renderHeader()}
              data={textLines}
              keyExtractor={lineItem =>
                `${
                  lineItem?.index !== undefined
                    ? lineItem?.index
                    : Math.floor(Math.random() * 1000)
                }`
              }
              renderItem={({item: lineItem, index}) => (
                <Animated.View entering={FadeIn} exiting={FadeOut}>
                  <Input
                    ref={refs[lineItem.index]}
                    variant="secondary"
                    onFocus={() => selectLine(lineItem.index)}
                    placeholder="Enter your line here"
                    onChangeText={line => {
                      editLine(line, lineItem.index);
                    }}
                    onSubmitEditing={nextLine}
                    blurOnSubmit={false}
                    value={lineItem.line}
                    placeholderTextColor="#a5b5bd"
                    onKeyPress={handleKeyPressed}
                  />
                  {index === textLines.length - 1 && (
                    <View style={tw`h-[${bottomInset}]px`} />
                  )}
                </Animated.View>
              )}
            />
          </View>
        </View>
      </HideKeyboard>
    </Gutter>
  );
};

export default TypeWriter;
