import {LinearGradient} from 'react-native-linear-gradient';
import {
  Image,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ImageSourcePropType,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'twrnc';

enum LayoutVariant {
  primary = 'primary',
  secondary = 'secondary',
}

type Props = {
  variant: `${LayoutVariant}`;
  children: React.ReactElement | React.ReactElement[];
  image?: string | any;
  style?: string;
  top?: boolean;
};

const Layout = ({variant, image, children, style, top = true}: Props) => {
  const {top: topInset} = useSafeAreaInsets();
  const getGradientColorByVariant = () => {
    switch (variant) {
      case 'primary':
        return [
          '#0f11123d',
          '#0f11124a',
          '#0f111265',
          '#0f111244',
          '#040607de',
        ];
      case 'secondary':
        return ['#9898b7'];
    }
  };

  const getContainerStyleByVariant = () => {
    switch (variant) {
      case 'primary':
        return '#040607';
      default:
        return '#010507';
    }
  };

  const getImage = (): ImageSourcePropType => {
    if (image && JSON.stringify(image).match('http|file')) {
      return {uri: image};
    }
    return image || '';
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{flex: 1, height: '100%'}}>
      <View
        style={tw.style(
          {paddingTop: top && topInset},
          `flex-1 ${style || ''} bg-[${getContainerStyleByVariant()}]`,
        )}>
        {image ? (
          <View style={styles.container__img}>
            <Image
              source={getImage()}
              style={tw`h-full`}
              resizeMode="cover"
              blurRadius={10}
            />
            <LinearGradient
              start={{x: 0.5, y: 0}}
              colors={['transparent', ...getGradientColorByVariant()]}
              style={tw.style(styles.container__img__layer, ' h-full')}
            />
          </View>
        ) : (
          <></>
        )}
        {children}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container__img: {
    position: 'absolute',
    height: '100%',
    zIndex: 0,
  },
  container__img__layer: {
    position: 'absolute',
    bottom: '0%',
    width: '100%',
    height: '100%',
    zIndex: 10,
    linearGradient: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 5,
      height: 200,
      width: 350,
    },
  },
});

export default Layout;
