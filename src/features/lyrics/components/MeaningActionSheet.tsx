import {View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  AddMeaningMutation,
  AddMeaningMutationVariables,
  Text as SeizeText,
} from '../../../generated';
import {Button, Input, Text} from '../../../theme/components';
import tw from 'twrnc';
import {useMutation} from '@apollo/client';
import {ADD_MEANING} from '../mutations';
import {useActionSheet, useToast} from '../../../context';

type Props = {
  line: SeizeText;
  lyricsId: string;
};
const MeaningActionSheet = ({line, lyricsId}: Props) => {
  const [meaning, setMeaning] = useState('');
  const {display} = useToast();
  const [addMeaning, {error, loading, data}] = useMutation<
    AddMeaningMutation,
    AddMeaningMutationVariables
  >(ADD_MEANING);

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
    if (error) {
      display('error', 'Cannot add this meaning..', 'please try later');
    }
  }, [error]);

  useEffect(() => {
    if (data) {
      if (data.addMeaning.text[line.index]?.meaning?.accepted) {
        return display('success', 'Your meaning is now visible to everyone !');
      }
      display(
        'success',
        'Your meaning has been set to submission',
        'Wait until what the author decides',
      );
    }
  }, [data]);

  return (
    <View style={tw`flex-1`}>
      <Text style="mb-2 text-xl" type="semiBold">
        Ajouter votre signication au texte
      </Text>
      <Text style="mb-4 text-[12px]" type="thin">
        Ce sera visible aux autres utilisateurs uniquement sur approbation de
        l'auteur
      </Text>
      <Text shadow style="mb-10">
        {line.line}
      </Text>
      <Input onChangeText={t => setMeaning(t)} multiline style="h-8/12" />
      <Button
        disabled={loading}
        loading={loading}
        style="absolute bottom-0"
        onPress={handleMeaning}
        variant="outlined"
        text="Proposer ma signification"
      />
    </View>
  );
};

export default MeaningActionSheet;
