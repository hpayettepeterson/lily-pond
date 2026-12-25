# Lily Pond

A live 3D view under the water of Lily Pond in Edgecomb, Maine. It runs in the browser.

**See it: https://hpayettepeterson.github.io/lily-pond/**

The pond follows the real season, weather and time of day in Edgecomb. Move the mouse to open the controls. There you can choose another season, weather or time, or call an animal. Press H to hide the controls.

Animals: largemouth bass and their young, white perch, pumpkinseed sunfish, American eel, painted turtle, bullfrog, common loon, bald eagle and, very rarely, a beaver.

The water temperature and the ice are calculated from the air temperature. They are not measured in the pond.

## Work on it

```
npm install
npm run build
```

The build writes the page to `dist/`. Open it through any local web server. After a commit, `npm run site` puts `dist/` online.

Made with [three.js](https://threejs.org) (MIT license). Weather data: [Open-Meteo](https://open-meteo.com) (CC BY 4.0).
