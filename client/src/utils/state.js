let state = JSON.parse(sessionStorage.getItem('state')) || {
    root: 'C',
    mode: 'Ionian',
};

const updateState = (newState) => {
    Object.assign(state, newState);
    sessionStorage.setItem('state', JSON.stringify(state));
    console.log('Updated state:', state);
};


export { state, updateState };
