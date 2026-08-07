import mongoose from 'mongoose';
import { config } from './env';

import { setServers } from "node:dns/promises";

setServers(["1.1.1.1", "8.8.8.8"]);

mongoose.connect(config.db.URI, {
    autoIndex: true
})
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log('Error: ', err));