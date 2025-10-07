import express, {Application as ExpressApp, Request, Response} from 'express';
import * as http from "node:http";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser"
import session from 'express-session';
import MongoStore from "connect-mongo";
import * as mongoose from "mongoose";

// ------------------------------------------------------------------------------------>

class Application {
    private app: ExpressApp;
    private mongoUri: string;

    constructor() {
        this.app = express();
        this.mongoUri = 'mongodb://127.0.0.1:27017/blog_db';
        this.setupConfig();
        this.mongoConnection();
    }

    public start(port: number = 3000) {
        const server = http.createServer(this.app);
        server.listen(port, () => console.log(`🚀 Server started on port ${port}`));
    }

    private setupConfig() {
        this.app.use(express.static('public'));
        this.app.use(express.json());
        this.app.use(express.urlencoded({extended: true}));
        this.app.use(cookieParser('my-cookie-secret'));
        this.app.use(session({
            secret: 'SecretKey',
            resave: false,
            saveUninitialized: false,
            store: MongoStore.create({
                mongoUrl: this.mongoUri,
                ttl: 24 * 60 * 60,
                autoRemove: 'native',
            }),
        }));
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

}


export default Application;