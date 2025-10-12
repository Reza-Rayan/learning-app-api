import express, {Application as ExpressApp, Request, Response} from 'express';
import * as http from 'node:http';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import * as mongoose from 'mongoose';
import APIRouter from 'app/http/routes/api';
import 'dotenv/config';
import {responseTransformer} from "app/http/middlewares/responseTransformer"; // ✅ Load .env variables

// ------------------------------------------------------------------------------------>

class Application {
    private app: ExpressApp;
    private mongoUri: string;

    constructor() {
        this.app = express();
        this.mongoUri = String(process.env.MONGO_URI);
        this.setupConfig();
        this.mongoConnection();
        this.setupRoutes();
        this.start(Number(process.env.PORT) || 3000);
    }

    public start(port: number = 3000) {
        const server = http.createServer(this.app);
        server.listen(port, () => console.log(`🚀 Server started on port ${port}`));
    }

    private setupConfig() {
        this.app.use(express.static('public'));
        this.app.use(bodyParser.json());
        this.app.use(bodyParser.urlencoded({extended: true}));
        this.app.use(cookieParser(process.env.COOKIE_SECRET || 'default-cookie-secret'));
        this.app.use(session({
            secret: String(process.env.SESSION_SECRET),
            resave: false,
            saveUninitialized: false,
            store: MongoStore.create({
                mongoUrl: this.mongoUri,
                ttl: 24 * 60 * 60,
                autoRemove: 'native',
            }),
        }));
        this.app.use(responseTransformer);
    }

    private async mongoConnection() {
        try {
            await mongoose.connect(this.mongoUri);
            console.log('✅ MongoDB connected');
        } catch (err) {
            console.error('❌ MongoDB connection error:', err);
            process.exit(1);
        }
    }

    private setupRoutes() {
        this.app.use('/api', APIRouter);
    }
}

export default Application;
