import {LinearGradient} from 'react-native-linear-gradient';
import {
  Image,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  ImageSourcePropType,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {IS_IOS} from '../../config/constants';

enum LayoutVariant {
  primary = 'primary',
  secondary = 'secondary',
}

type Props = {
  variant: `${LayoutVariant}`;
  children: React.ReactElement;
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
      behavior={IS_IOS ? 'padding' : 'height'}
      style={{flex: 1, height: '100%'}}>
      <View
        className={`flex-1 ${
          style || ''
        } bg-[${getContainerStyleByVariant()}]`}>
        {image ? (
          <View style={styles.container__img}>
            <Image
              source={getImage()}
              className="h-full"
              resizeMode="cover"
              blurRadius={10}
            />
            <LinearGradient
              start={{x: 0.5, y: 0}}
              colors={['transparent', ...getGradientColorByVariant()]}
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
  },
});

export default Layout;
