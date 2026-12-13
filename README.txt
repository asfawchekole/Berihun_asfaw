BERIHUN ASFAW + DMAZA ONLINE ACADEMY — INTEGRATED WEBSITE V12

ONE PROJECT, THREE CONNECTED AREAS
1. Berihun Personal Website
   - Professional profile, education, interests and contact
   - Videos and social media links
   - Business, advertising and payment information sections

2. DMAZA Online Academy
   - Six learning areas: Public Health Fundamentals; TB Education & Prevention;
     Research Methodology, Data Analysis & Scientific Report Writing;
     Digital Marketing; Artificial Intelligence & Digital Skills;
     Professional Development / CPD learning
   - Student registration, course selection, starter lessons, progress,
     knowledge checks and pilot completion certificates

3. Berihun AI Assistant
   - Floating AI chat assistant and website editor preview
   - Server endpoint at /api/chat
   - Optional live web search for current-evidence questions
   - API key stays on the server, never in public HTML

IMPORTANT HONEST LIMITATIONS
- The academy portal in this release is a pilot. Student registration, progress
  and certificate records use the visitor's browser localStorage. They are not
  server-synchronized, protected by student login, or publicly verifiable.
- The pilot certificates are not accredited qualifications or approved CPD awards.
- Payment methods are informational only; checkout is not integrated.
- The AI assistant works only after the backend is deployed and OPENAI_API_KEY
  and OPENAI_MODEL are configured on the server.
- Never put an OpenAI API key in index.html, GitHub, a public ZIP, or a public message.

RECOMMENDED DEPLOYMENT FOR YOUR NETLIFY WEBSITE
Part A — Publish the website files on Netlify
1. Extract this ZIP.
2. Upload the extracted project folder to Netlify Drop. The index.html file must
   be at the top level of the uploaded folder.
3. This publishes the public website. It does not run server.mjs or activate AI.

Part B — Activate the AI backend
1. Create a Node.js Web Service on Render and connect a GitHub repository containing
   package.json, server.mjs and index.html (or deploy the complete project there).
2. Build command: npm install
3. Start command: npm start
4. In the Render Environment settings, add OPENAI_API_KEY as a secret and
   OPENAI_MODEL as a model name available to your OpenAI API account.
5. Deploy and test https://YOUR-RENDER-SERVICE.onrender.com/api/health

Part C — Connect Netlify to the backend
1. In the extracted website folder, open _redirects.template.
2. Replace BACKEND-NAME with the real Render service hostname.
3. Save the file as exactly "_redirects" (no .txt or .template extension).
4. Upload/redeploy the folder on Netlify.
5. Test the AI assistant on the Netlify website.

Alternative: Deploy the complete Node project directly to Render. Render will then
serve both the website and /api/chat from one service, so a Netlify proxy is not
needed. This is an alternative to the Netlify + Render split.

BEFORE A REAL ACADEMY LAUNCH
Implement secure student authentication, a server-side database, role-based
admin/teacher/family access, private course-file storage, server-side assessments,
certificate issuance and public verification, privacy/retention controls, email,
backups, and a compliant payment provider. Do not collect sensitive student
information or accept tuition payments through the localStorage pilot.

LOCAL TEST
Requires Node.js 20+:
  npm install
  cp .env.example .env
  # Add your real API key and an API model available to your account in .env
  npm start
Open http://localhost:3000


V13 DESIGN UPDATE
- Added the supplied Berihun portrait at assets/berihun-profile.jpg.
- Added a photo-led hero section with a subtle animated color overlay.
- The current site uses one supplied portrait. To rotate between different personal photos, add more photos with permission and configure a gallery; no additional photos were supplied in this update.
- This remains a pilot front end. Local browser storage is not a secure student database. Do not collect sensitive student information or accept payments until secure authentication, database, payment processing, backups, and public certificate verification are deployed and tested.
