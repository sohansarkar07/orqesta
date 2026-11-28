// Vercel serverless entry point — re-exports the Express app
// Vercel picks this up automatically as an API function.
export { app as default } from '../server/index.js';
