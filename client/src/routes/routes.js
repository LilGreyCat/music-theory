import { Router } from './router.js';
import { ScaleExplorer } from '../pages/scale-explorer.js';

export const initRoutes = () => {
    Router.addRoute('scaleExplorer', ScaleExplorer.render, ScaleExplorer.init);
};
