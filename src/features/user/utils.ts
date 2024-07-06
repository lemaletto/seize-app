import {NativeModules, Platform} from 'react-native';

const getSystemLocale = () => {
  return Platform.OS === 'ios'
    ? NativeModules.SettingsManager.settings.AppleLocale ||
        NativeModules.SettingsManager.settings.AppleLanguages[0]
    : // Android:
      NativeModules.I18nManager?.localeIdentifier || 'fr_FR'; // "fr_FR"
};

export {getSystemLocale};
