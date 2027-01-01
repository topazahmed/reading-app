# Mr. Pintu Pant

React Native app built with Expo for iOS and Android.

## Run locally

```bash
npm install
npm start
```

Use the Expo Go app or start a simulator:

```bash
npm run ios
npm run android
```

## Production builds

Install and authenticate the EAS CLI:

```bash
npm install --global eas-cli
eas login
eas build:configure
```

Then build and submit:

```bash
eas build --platform ios --profile production
eas build --platform android --profile production
eas submit --platform ios --profile production
eas submit --platform android --profile production
```
