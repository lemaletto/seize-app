import React from 'react';
import {View} from 'react-native';
import tw from 'twrnc';
import {Button, Text} from '../../../theme/components';

export type ActionSelectionType = 'draft' | 'music' | 'image' | 'randomImage';

type Props = {
  actions: (type: ActionSelectionType) => void;
};

const WriteMachineActionSheet = ({actions}: Props) => {
  return (
    <View>
      <View style={tw`gap-6`}>
        <View style={tw`gap-2`}>
          <Button
            variant="info"
            onPress={() => actions('draft')}
            text="Vos brouillons"
            icon="libraryOutline"
          />
          <Text>Retrouver un texte que vous avez sauvegardé</Text>
        </View>
        <View style={tw`gap-2`}>
          <Button
            style="w-full"
            variant="outlined"
            text="Votre image"
            onPress={() => actions('image')}
            icon="photo"
          />
          <Text>Ajouter une image de fond !</Text>
        </View>
        <View style={tw`gap-2`}>
          <Button
            variant="outlined"
            text="Générer une image random"
            onPress={() => actions('randomImage')}
            icon="photo"
          />
          <Text>ou ajouter une image random !</Text>
        </View>
      </View>
    </View>
  );
};

export default WriteMachineActionSheet;
