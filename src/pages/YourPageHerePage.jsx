function YourPageHerePage() {
  return (
    <section>
      <h2>Your page here</h2>
      <p>
        This web app is intentionally simple so that you can quickly start developing your ideas.
      </p>
      <ul className="info-list">
        <li>Read the repository README for setup and contribution steps.</li>
        <li>https://github.com/johnmalbert/kalos-techies.git</li>
        <li>Create a new component in src/pages for your feature.</li>
        <li>Add your route in src/App.jsx so it appears in the navigation.</li>
      </ul>

      <h3>Run locally</h3>
      <p>Use these commands to clone the project and start the Vite dev server.</p>
      <pre className="setup-commands">
        <code>{`git clone https://github.com/johnmalbert/kalos-techies.git
cd kalos-techies
npm install
npm run dev`}</code>
      </pre>
      <p>Then open http://localhost:5173 in your browser.</p>
    </section>
  )
}

export default YourPageHerePage
