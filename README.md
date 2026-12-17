# Taksshinamoorthy V T — Portfolio

React and Vite portfolio with a draggable Three.js skills globe, six animated 3D project illustrations, six project dialogs and three persistent themes. The WebGL scenes use React Three Fiber, TypeScript and GLSL. Reduced motion and browsers without WebGL 2 use static artwork.

## Development

Use Node.js 22 and npm. Run `npm ci` and `npm run dev`.

## Verification and deployment

Run `npm run build` to type-check the scenes and generate `dist/`. Run `npm test` with Google Chrome installed to exercise the production build at four viewport widths. Use `npm run preview` to inspect it locally.

Vercel can build the repository with the Vite preset and serve `dist/`.

## Content

- Edit project links and professional information in `src/main.jsx`. PillBridge, GCC Hiring and EvolvEd link to the GitHub profile until repository URLs are available.
- The contact form opens a draft in the visitor’s email app.
- The résumé and original project artwork are in `public/`. PillBridge uses the original artwork. The other five scenes use procedural geometry in `src/Projects.tsx` with static renders in `public/previews`.
- Technology marks come from [Devicon](https://github.com/devicons/devicon). See `public/icons/LICENSE.txt`.
