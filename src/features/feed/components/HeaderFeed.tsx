import React from 'react';
import {View, StyleSheet} from 'react-native';
import tw from 'twrnc';
import {Text, Icon, Button} from '../../../theme/components';
import {useToast} from '../../../context';
import LinearGradient from 'react-native-linear-gradient';

export const HeaderLeft = ({name}: {name: string}) => {
  return (
    <View style={tw.style(`flex-row items-center`)}>
      <Text type="semiBold" style="text-3xl h-full">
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
            'Cette fonctionnalité sera bientôt implémentée',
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
    shadowColor: '#0c0c23',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.7,
    shadowRadius: 10,
  },
});

const FeedHeader = () => {
  return (
    <View
      style={tw.style(
        styles.shadow,
        `bg-[#000] pt-14 pb-3 w-full items-center`,
      )}>
      <LinearGradient
        start={{x: 0.5, y: 0}}
        locations={[0.3, 0.9]}
        colors={['#282774', '#060611']}
        style={tw`w-full h-30 bottom-0 absolute`}
      />
      <View style={tw`w-11/12 mx-auto flex-row items-center justify-between`}>
        <HeaderLeft name="Malet" />
        <HeaderRight />
      </View>
    </View>
  );
};

export default FeedHeader;
