import React from 'react';
import {View, StyleSheet} from 'react-native';
import tw from 'twrnc';
import {Text, Icon, Button} from '../../../theme/components';
import {useToast} from '../../../context';
import LinearGradient from 'react-native-linear-gradient';
import {useMe} from '../../../hooks';
import {CustomBlurView, Fallback} from '../../../shared/components';

const FeedHeader = () => {
  const {display} = useToast();

  const {me, loading} = useMe();
  return (
    <CustomBlurView
      blurAmount={10}
      style={{
        position: 'absolute',
        width: '100%',
        height: '15%',
        top: 0,
        zIndex: 10,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <LinearGradient
        start={{x: 0.5, y: 0}}
        locations={[0.3, 0.9]}
        colors={['#28277447', '#2f2f892c']}
        style={tw`w-full h-full bottom-0 absolute`}
      />
      <LinearGradient
        start={{x: 0.5, y: 0}}
        locations={[0.3, 0.9]}
        colors={['#01050741', '#000000']}
        style={tw`w-full h-full bottom-0 absolute`}
      />
      <View
        style={{gap: 40}}
        className="w-11/12 mx-auto flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Fallback loading={loading}>
            <Text
              type="semiBold"
              style="text-4xl top-4 h-full"
              numberOfLines={1}>
              {me.artistName}
            </Text>
          </Fallback>
        </View>
        <View style={{gap: 12}} className="flex-row items-end justify-end">
          {/* // todo - feature notif */}
          {/* <Button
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
          /> */}
        </View>
      </View>
    </CustomBlurView>
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#060611',
    shadowOffset: {width: 10, height: 10},
    shadowOpacity: 1,
    shadowRadius: 10,
  },
});

export default FeedHeader;
