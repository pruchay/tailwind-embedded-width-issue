# Tailwind Container Query Issue in Embedded Web Component

### React + TypeScript + Vite + TailwindCSS 

This minimal reproduction demonstrates an issue where Tailwind CSS media queries (like xl:) are based on window.innerWidth, not the width of an embedded custom element.

The <embedded-app> web component is rendered inside a narrow container (e.g., 500px), but it still applies styles for wide screens because Tailwind uses the browser viewport width, not the component/container width.

Expected: Tailwind should apply responsive styles based on the width of the container element.
Actual: It applies styles based on `window.innerWidth`, ignoring the actual width of the embedded component.

See `emb-app/src/components/Navigation.tsx` and `emb-app/src/EmbeddedWrapper.tsx` for the relevant code.

## How to run

### Standalone app
1. Go to the `emb-app` directory
2. Run `npm i`
3. Run `npm run build`, then `npm run build-embedded`
4. Navigate to the `emb-app/dist` directory and run `npm run preview`
5. It will run a local server, you can open http://localhost:4173 and check the stand-alone app.

### Host app with embedded app
1. Go to the `host` directory
2. Run `npm i`
3. Run `npm run dev`
4. It will run a local server, you can open http://localhost:5173 and check the host app.

## Test

Open the http://localhost:4173/ and try to resize the browser window.
You should see the navigation bar changes button styles based on the window width.

Open the http://localhost:5173/ and check the embedded component. 
In the `host/src/App.tsx` container `width` is set to the `800px`, but the embedded component is behaving like it's in the full-screen mode. It's because Tailwind uses `window.innerWidth` to calculate media queries. 
Try to change the browser window width to see that the embedded component reacts to the browser width changes.