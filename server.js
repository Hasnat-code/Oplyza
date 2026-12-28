import express from 'express';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { createContactRouter } from './server/contact.js';

dotenv.config({ path: ['.env.local', '.env'], quiet: true });

const app = express();
app.disable('x-powered-by');
app.use(createContactRouter(process.env));
app.use(express.static(fileURLToPath(new URL('./dist/', import.meta.url))));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Oplyza is listening on port ' + port));
