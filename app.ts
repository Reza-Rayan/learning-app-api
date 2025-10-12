import "app-module-path/register";
import {addPath} from 'app-module-path';
import path from 'path';
import Application from "./app/index";
import dotenv from 'dotenv';
// Add absolute import base
addPath(path.resolve(__dirname, 'app'));

dotenv.config();
new Application();