import React, {Dispatch, SetStateAction, useCallback, useRef} from 'react';
import {TextInput} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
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
  playPause: () => Promise<void>;
  resetTrack: () => Promise<void>;
  removeTrack: () => Promise<void>;
};
const TypeWriter = ({
  soundLink,
  setSoundLink,
  duration,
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

  const handleDocumentSelection = useCallback(async () => {
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
        type: [DocumentPicker.types.audio],
      });
      if (response[0] && response[0].uri) {
        setCurrentLyricsInput(
          'soundtrackName',
          response[0].name?.toString() || '',
        );
        setSoundLink(response[0].uri);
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
      default:
        break;
    }

    hideActionSheet();
  };

  const openCTA = () => {
    showActionSheet(
      ctaActionSheetRef.current,
      <WriteMachineActionSheet actions={handleActions} />,
      undefined,
      {height: ['50%']},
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
    return (
      !!!lyricsInput.title ||
      addDraftLoading ||
      updateDraftLoading ||
      textLines.length === 0 ||
      textLines[0].line === ''
    );
  };

  const onSaveOrUpdateDraft = async () => {
    await saveOrUpdateDraft(!!lyricsInput.id);
  };

  const handleMusic = () => {
    handleDocumentSelection();
  };

  const renderHeader = () => {
    return (
      <View style={{marginTop: 0}} className="gap-3">
        <View style={{gap: 16}} className="flex-row justify-end items-center">
          <Button
            disabled={addDraftLoading || updateDraftLoading}
            iconSize={15}
            variant="info"
            onPress={handleMusic}
            icon="musicalNote"
          />
          <Button
            disabled={getSavedDisabledState()}
            iconSize={15}
            variant="primary"
            onPress={complete}
            icon="check"
          />
          <Button
            disabled={getSavedDisabledState()}
            iconSize={15}
            variant="quiet"
            onPress={onSaveOrUpdateDraft}
            loading={addDraftLoading || updateDraftLoading}
            icon="pencil"
          />
          <Button
            iconSize={15}
            variant="quiet"
            onPress={openCTA}
            icon="threeDots"
          />
        </View>
        <View>
          <Text type="semiBold" style="text-2xl flex-1 text-center">
            {me.artistName}
          </Text>
        </View>

        {soundLink && duration ? (
          <Animated.View entering={FadeIn} exiting={FadeOut}>
            <Text style="text-center">
              {Math.floor(duration / 60)}:{Math.floor(duration % 60)}
            </Text>
          </Animated.View>
        ) : (
          <></>
        )}

        <View className="flex-1 flex-row" />
        {soundLink ? (
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            style={{gap: 42}}
            className="flex-row justify-center items-center">
            <Button
              variant="ghost"
              onPress={resetTrack}
              style=""
              icon="skipBack"
            />

            <Button
              variant="ghost"
              onPress={playPause}
              style=""
              icon={isPlaying ? 'pause' : 'playOutline'}
            />
            <Button
              icon="square"
              variant="ghost"
              onPress={removeTrack}
              style=""
            />
          </Animated.View>
        ) : (
          <></>
        )}
        <View className="mt-2 mb-10">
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
                  <TextInput
                    style={{fontFamily: 'Montserrat', fontWeight: '800'}}
                    className="bg-transparent text-xl text-white py-2 "
                    ref={refs[lineItem.index]}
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
