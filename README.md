# Kalos Techies

A beginner-friendly React + Vite project designed so each developer can take ownership of a page and start building quickly.

## Current routes

- `/` -> Home
- `/verse-memory-tool` -> Verse Memory Tool
- `/your-page-here` -> Your page here

## Clone and run locally

1. Clone the repository:

	```bash
	git clone <your-repo-url>
	cd kalos-techies
	```

2. Install dependencies:

	```bash
	npm install
	```

3. Start the local development server:

	```bash
	npm run dev
	```

4. Open the app in your browser:

	```
	http://localhost:5173
	```

## How to add your own page

1. Create a page component in `src/pages`.
2. Add a route in `src/App.jsx`.
3. Add a nav link in `src/App.jsx` so people can access it.
4. Keep your page focused and include basic instructions for the next contributor.

Example page component:

```jsx
function NewFeaturePage() {
  return (
	 <section>
		<h2>New Feature</h2>
		<p>Build your feature here.</p>
	 </section>
  )
}

export default NewFeaturePage
```

## Azure Static Web Apps notes

- The app is ready to deploy as a single-page app.
- `staticwebapp.config.json` is included so deep links route correctly to `index.html`.
- Build command: `npm run build`
- Output folder: `dist`
