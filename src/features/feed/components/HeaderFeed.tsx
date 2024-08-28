import React from 'react';
import {View, StyleSheet} from 'react-native';
import tw from 'twrnc';
import {useToast} from '../../../context';
import LinearGradient from 'react-native-linear-gradient';
import {useMe} from '../../../hooks';
import {Fallback} from '../../../shared/components';
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {IS_ANDROID} from '../../../config/constants';

type Props = {
  scrollY: SharedValue<number>;
};
const FeedHeader = ({scrollY}: Props) => {
  const {display} = useToast();

  const textStyles = useAnimatedStyle(() => {
    return {
      color: 'white',
      fontFamily: 'Montserrat',
      fontWeight: IS_ANDROID ? '800' : '600',
      fontSize: interpolate(
        scrollY.value,
        [0, 200],
        [30, 20],
        Extrapolation.CLAMP,
      ),
      alignSelf: 'center',
      marginTop: interpolate(
        scrollY.value,
        [0, 100, 200],
        [20, 10, 5],
        Extrapolation.CLAMP,
      ),
    };
  });

  const {me, loading} = useMe();
  return (
    <View
      style={tw.style(
        styles.shadow,
        `bg-[#000] pt-10 pb-3 w-full items-center`,
      )}>
      <LinearGradient
        start={{x: 0.5, y: 0}}
        locations={[0.3, 0.9]}
        colors={['#02091F', '#000000']}
        style={tw`w-full h-30 bottom-0 absolute`}
      />
      <View
        style={tw`w-11/12 mx-auto flex-row items-center gap-10 justify-between`}>
        <View style={tw.style(`flex-row items-center flex-1 flex-1`)}>
          <Fallback style="flex-1" loading={loading}>
            <Animated.Text style={textStyles} numberOfLines={1}>
              {me.artistName}
            </Animated.Text>
          </Fallback>
        </View>
        <View style={tw`flex-row items-end gap-4  justify-end`}>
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
    </View>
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
