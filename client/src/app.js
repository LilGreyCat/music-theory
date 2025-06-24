import { Router } from './routes/router.js';
import { initRoutes } from './routes/routes.js';
import { state, updateState } from './utils/state.js';

const app = () => {
    try {
        initRoutes();
        Router.init({ state, updateState });
    } catch (error) {
        console.error("Error initializing app:",error);
    }
};

app();
