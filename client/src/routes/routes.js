import { Router } from './router.js';
import { testPage } from '../pages/test.js';

export const initRoutes = () => {
    Router.addRoute('test', testPage.render, testPage.init);
};
