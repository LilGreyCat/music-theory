const Router = {
    routes: {},

    addRoute: (path, renderFunc, initFunc = () => {}) => {
       Router.routes[path] = {
          render: renderFunc,
          init: (context) => initFunc(context),
       };
    },


    init: ({ state, updateState }) => {
        if (!window.location.hash) {
            window.location.hash = 'scaleExplorer';
        }

        const handleRouteChange = () => {
            const path = window.location.hash.slice(1);
            const route = Router.routes[path];
            const app = document.getElementById('app');

            if (route) {
                app.innerHTML = route.render(state);
                if (route.init) route.init({ state, updateState });
            } else {
                app.innerHTML = '<h1>404: Not Found</h1>';
            }
        };

        window.addEventListener('hashchange', handleRouteChange);
        handleRouteChange();
    },
};

const servePage = (route) => {
    history.pushState(null, null, `#${route}`);
    window.dispatchEvent(new Event('hashchange'));
};

export { Router, servePage };
