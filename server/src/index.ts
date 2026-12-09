import { createApp } from './app.js';
import { config } from './config.js';
createApp().listen(config.port,()=>console.info(`Catalogue API listening on http://localhost:${config.port}`));
