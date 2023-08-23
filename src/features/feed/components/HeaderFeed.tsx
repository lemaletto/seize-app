import React from 'react';
import {View, StyleSheet} from 'react-native';
import tw from 'twrnc';
import {Text, Icon, Button} from '../../../theme/components';
import {useToast} from '../../../context';

export const HeaderLeft = ({name}: {name: string}) => {
  return (
    <View style={tw.style(`flex-row items-center`)}>
      <Text type="MontserratSemiBold" style="text-3xl h-full">
        {name}
      </Text>
      <Icon name="pen" style="text-sm text-white ml-2" />
    </View>
  );
};

export const HeaderRight = () => {
  const {display} = useToast();
  return (
    <View style={tw`flex-row items-end gap-4`}>
      <Button
        style="h-9 w-9 rounded-full"
        variant="quiet"
        icon="bell"
        onPress={() =>
          display(
            'info',
            'Prochainement Disponible',
            'Cette fonctionnalité sera bientôt implémentée'
          )
        }
      />
      <Button
        style="h-9 w-9 rounded-full"
        variant="quiet"
        icon="libraryOutline"
        onPress={() => {}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#131313',
    shadowOffset: {width: 0, height: 20},
    shadowOpacity: 0.7,
    shadowRadius: 10,
  },
});

const FeedHeader = () => {
  return (
    <View
      style={tw.style(
        styles.shadow,
        `bg-[#0F1112] pt-14 pb-3 w-full items-center`
      )}
    >
      <View style={tw`w-11/12 mx-auto flex-row items-center justify-between`}>
        <HeaderLeft name="Malet" />
        <HeaderRight />
      </View>
    </View>
  );
};

export default FeedHeader;
