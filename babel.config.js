module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'nativewind/babel',
    'react-native-reanimated/plugin',
    [
      'module:react-native-dotenv',
      {
        envName: 'APP_ENV',
        moduleName: '@env',
        path: '.env',
        safe: false,
        allowUndefined: true,
        verbose: false,
      },
    ],
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: [
          '.ios.ts',
          '.ios.tsx',
          '.android.ts',
          '.android.tsx',
          '.ts',
          '.tsx',
          '.js',
          '.jsx',
          '.json',
        ],
        alias: {
          '@hooks': ['./src/hooks'],
          '@features': ['./src/features'],
          '@theme': ['./src/theme'],
          '@context': ['./src/context'],
          '@services': ['./src/services'],
          '@navigation': ['./src/navigation'],
          '@generated': ['./src/generated'],
          '@config': ['./src/config'],
        },
      },
    ],
  ],
};
