import "app-module-path/register";
import {addPath} from 'app-module-path';
import path from 'path';
import Application from "./app/index";

// Add absolute import base
addPath(path.resolve(__dirname, 'app'));

new Application();