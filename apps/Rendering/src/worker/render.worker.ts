import Bull from 'Bull';
import { config } from '../config/env';
import { Render } from './service';
import { RequestFromBodyExport } from '../types';
import { Models } from '../models';

// Define Queue
const renderRemotionQueue = new Bull('render', config.redisOptions);

// Define Process
renderRemotionQueue.process(async (payload, done) => {
    const data = payload.data as RequestFromBodyExport;
    await Render({ ...data, done })
});

// Events
renderRemotionQueue.on('completed', (job) => {
    console.log(`${job.id} completed`)
});

// todo:
// renderRemotionQueue.on('error', (error) => {
    // console.error('Error Message partial:', error);
// })
// 
// renderRemotionQueue.on('failed', async ({ data }: { data: RequestFromBodyExport } & Omit<Bull.Job, 'data'>, error) => {
    // console.error('Error: ', error);
// });

export { renderRemotionQueue };