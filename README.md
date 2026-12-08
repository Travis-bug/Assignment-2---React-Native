# COMP3074 Assignment 2 – React Native Pay Calculator

React Native (Expo) app with a drawer navigator containing two screens:

- **Main** – enter hours worked, hourly rate and tax rate (%) → shows Pay, Overtime pay, Total pay and Tax.
- **About** – shows student name and ID, with a button (and the drawer) to return to Main.

## Pay rules
- hours ≤ 40: `pay = hours × rate`, `overtime = 0`
- hours > 40: `pay = 40 × rate`, `overtime = (hours − 40) × rate × 1.5`
- `total = pay + overtime`, `tax = pay × tax_rate`

## Project layout
```
App.js                        Drawer navigator (React Navigation)
src/screens/MainScreen.js     Inputs, validation, results (React state)
src/screens/AboutScreen.js    Name + student ID
src/utils/payCalculator.js    Pure calculation / parsing helpers
```

## Run on the Android Emulator
```bash
npm install
npx expo run:android
```
(Requires Android SDK, a running emulator, and JDK 17–21.)
