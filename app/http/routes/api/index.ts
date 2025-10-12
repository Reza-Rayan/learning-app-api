import {Router} from "express";
import AuthRouter from "app/http/routes/api/auth";


const APIRouter = Router();

APIRouter.use('/auth', AuthRouter);

export default APIRouter;