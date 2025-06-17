import { Router } from './routes/router.js';
import { initRoutes } from './routes/routes.js';

const app = () => {
    try {
        initRoutes();
        Router.init();
    } catch (error) {
        console.error("Error initializing app:",error);
    }
};

app();
