import React from 'react';
import {ScrollView, View} from 'react-native';
import tw from 'twrnc';
import {Button, Text} from '../../../theme/components';

export type ActionSelectionType = 'draft' | 'music' | 'image' | 'randomImage';

type Props = {
  actions: (type: ActionSelectionType) => void;
};

const WriteMachineActions = ({actions}: Props) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={tw`gap-6`}>
        <View style={tw`gap-2`}>
          <Button
            onPress={() => actions('draft')}
            text="Vos brouillons"
            icon="libraryOutline"
          />
          <Text>Retrouver un texte que vous avez sauvegardé</Text>
        </View>
        <View style={tw`gap-2`}>
          <Button
            onPress={() => actions('music')}
            text="Votre instru"
            icon="musicalNote"
          />
          <Text>Ajouter une musique pour avoir un rythme !</Text>
          <Text type="thin" style="text-[12px]">
            Les autres utilisateurs pourront s'entrainer sur la musique de votre
            choix
          </Text>
        </View>
        <View style={tw`gap-2`}>
          <Button
            text="Votre image"
            onPress={() => actions('image')}
            icon="photo"
          />
          <Text>Ajouter une image de fond !</Text>
        </View>
        <View style={tw`gap-2`}>
          <Button
            text="Générer une image random"
            onPress={() => actions('randomImage')}
            icon="photo"
          />
          <Text>ou ajouter une image random !</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default WriteMachineActions;
