import { initAmbientBackground } from './ambient-background.js';
import { startWorkspace } from './workspace-loader.js';

// Preserve the existing independent canvas. Vue mounts only inside #app.
initAmbientBackground();

if (import.meta.env?.DEV) {
  import('./src/main.js');
} else {
  await startWorkspace(document,()=>import('./content-dist/vitabalance.js'));
}
