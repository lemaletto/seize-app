import {View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  AcceptMeaningMutation,
  AcceptMeaningMutationVariables,
  AddMeaningMutation,
  AddMeaningMutationVariables,
  Text as SeizeText,
} from '../../../generated';
import {Button, Input, Text} from '../../../theme/components';
import tw from 'twrnc';
import {useMutation} from '@apollo/client';
import {ACCEPT_MEANING, ADD_MEANING} from '../mutations';
import {useActionSheet, useToast} from '../../../context';
import {useMe} from '../../../hooks';

type Props = {
  line: SeizeText;
  lyricsId: string;
};
// todo - handle delete meaning
const MeaningActionSheet = ({line, lyricsId}: Props) => {
  const [meaning, setMeaning] = useState('');
  const {display} = useToast();
  const [
    addMeaning,
    {error: addMeaningError, loading: addMeaningLoading, data: addMeaningData},
  ] = useMutation<AddMeaningMutation, AddMeaningMutationVariables>(ADD_MEANING);

  const [
    acceptMeaning,
    {
      error: acceptMeaningError,
      loading: acceptMeaningLoading,
      data: acceptMeaningData,
    },
  ] = useMutation<AcceptMeaningMutation, AcceptMeaningMutationVariables>(
    ACCEPT_MEANING,
  );

  const {me} = useMe();

  const {hideActionSheet} = useActionSheet();

  const handleMeaning = async () => {
    await addMeaning({
      variables: {
        description: meaning,
        lineIndex: line.index,
        lyricsId,
      },
    });
    hideActionSheet();
  };

  useEffect(() => {
    if (addMeaningError) {
      display('error', 'Cannot add this meaning..', 'please try later');
    }

    if (acceptMeaningError) {
      display('error', 'Cannot accept this meaning..', 'please try later');
    }
  }, [addMeaningError, acceptMeaningError]);

  useEffect(() => {
    if (addMeaningData) {
      if (addMeaningData.addMeaning.text[line.index]?.meaning?.accepted) {
        return display('success', 'Your meaning is now visible to everyone !');
      }
      display(
        'success',
        'Your meaning has been set to submission',
        'Wait until what the author decides',
      );
    }

    if (acceptMeaningData) {
      return display('success', 'The meaning is now visible to everyone !');
    }
  }, [addMeaningData, acceptMeaningData]);

  const handleAcceptMeaning = async () => {
    hideActionSheet();
    await acceptMeaning({
      variables: {
        accepted: true,
        lyricsId,
        lineIndex: line.index,
      },
    });
  };

  const renderMeaning = () => {
    if (
      line.meaning &&
      !line.meaning.accepted &&
      line.meaning.userId !== me.id
    ) {
      return (
        <View style={tw`gap-2`}>
          <Text style="mb-4 text-[12px]" type="thin">
            Visible aux autres utilisateurs uniquement sur votre approbation
          </Text>
          <Text style="mb-5">{line.meaning.description}</Text>
          <Button
            text="Accepter"
            variant="outlined"
            onPress={handleAcceptMeaning}
            loading={acceptMeaningLoading}
            disabled={acceptMeaningLoading}
          />
        </View>
      );
    }

    return (
      <>
        <Text style="mb-4 text-[12px]" type="thin">
          Ce sera visible aux autres utilisateurs uniquement sur approbation de
          l'auteur
        </Text>
        <Text shadow style="mb-10">
          {line.line}
        </Text>
        <Input onChangeText={t => setMeaning(t)} multiline style="h-8/12" />
        <Button
          disabled={addMeaningLoading}
          loading={addMeaningLoading}
          style="absolute bottom-0"
          onPress={handleMeaning}
          variant="outlined"
          text="Proposer ma signification"
        />
      </>
    );
  };

  return (
    <View style={tw`flex-1`}>
      <Text style="mb-2 text-xl" type="semiBold">
        Signication au texte
      </Text>
      {renderMeaning()}
    </View>
  );
};

export default MeaningActionSheet;
