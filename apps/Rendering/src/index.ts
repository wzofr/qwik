import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { routes } from './routes';
import { ErrorHandler } from './exception';

const app = express();


process.on('warning', (warning) => {
    console.log('Warning Stack: ', warning.stack);
});

app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());

app.use(routes);

app.use(ErrorHandler);

app.listen(48832, () => {
    console.log('Server running in port 48832');
});

export default app;