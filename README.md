# Simulation App

A multi-file React Native lab project for CMPS 3390 built with Expo SDK 54.

## Project structure

- `App.jsx`
- `components/`
  - `Dashboard.jsx`
  - `NameGenerator.jsx`
  - `NavigationTabs.jsx`
  - `OilMonitor.jsx`
  - `SectionCard.jsx`
  - `StockTicker.jsx`
- `utils/`
  - `constants.js`
  - `helpers.js`
  - `nameUtils.js`

## Requirements

- Node.js 20 or newer recommended
- Expo Go compatible with SDK 54

## Install and run

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go.

## If you still see a version mismatch

Clear the previous install and cache, then reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
npx expo start --clear
```

## Notes

- Source files that render UI were changed to `.jsx` whenever possible.
- Utility modules remain `.js` because they do not contain JSX.
- The app contains four sections: Dashboard, Stock Ticker, Name Generator, and Oil Pump Monitor.
