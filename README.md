# Campus Brew Cafe - CSI-513 Assignment 1

Expo Router app that shows a cafe menu, a card component and an order total.

## Run
    npm install
    npx expo start

## Test the empty state (Q1)
Temporarily change `const menu = [...]` to `const menu = [];` in `app/index.js`,
check that "No items found" appears, then restore the original data.

## Structure
- `app/_layout.js` - root Stack layout
- `app/index.js` - menu screen (FlatList, count, order total)
- `components/MenuCard.js` - reusable card
- `PartB.md` - database comparison and decisions
