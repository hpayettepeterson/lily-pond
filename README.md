# Lily Pond

A live 3D view under the water of Lily Pond in Edgecomb, Maine. It runs in the browser.

**See it: https://hpayettepeterson.github.io/lily-pond/**

The pond follows the real season, weather and time of day in Edgecomb. Move the mouse to open the controls. On a phone, a button at the top shows and hides them. There you can choose another season, weather or time, or call an animal.

The first row of the controls has five views:

- **Underwater**: the eye is in the pond.
- **Waterline**: the eye is at the surface, with forest and sky above and the pond below.
- **Any day since 1940**: the pond with the real weather of the day you choose, and the ice of every winter.
- **Fishing**: the mouse or a finger moves the lure. Bass look at it, follow it and sometimes bite. Each lure needs its own movement.
- **Ice fishing**: the same through a hole in the ice.

Animals: largemouth bass and their young, white perch, pumpkinseed sunfish, American eel, painted turtle, bullfrog, common loon, bald eagle and, very rarely, a beaver. They notice each other: a loon dives and leaves when a beaver comes, and small fish open a way for the large ones.

The water temperature and the ice are calculated from the air temperature. They are not measured in the pond. The far shore is drawn by the program. It is not the real shoreline.

## Work on it

```
npm install
npm run build
```

The build writes the page to `dist/`. Open it through any local web server. After a commit, `npm run site` puts `dist/` online.

Made with [three.js](https://threejs.org) (MIT license). Weather data: [Open-Meteo](https://open-meteo.com) (CC BY 4.0). Past days: ERA5, Copernicus Climate Change Service, through Open-Meteo.
