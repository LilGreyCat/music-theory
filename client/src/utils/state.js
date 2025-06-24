let state = JSON.parse(sessionStorage.getItem('state')) || {
    root: null,
    mode: null,
};

const updateState = (newState) => {
    Object.assign(state, newState);
    sessionStorage.setItem('state', JSON.stringify(state));
    console.log('Updated state:', state);
};


export { state, updateState };
