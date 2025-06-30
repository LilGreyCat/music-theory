let state = JSON.parse(sessionStorage.getItem('state')) || {
    root: "C",
    mode: "Ionian",
};

/**
 * Updates the current state by merging the provided newState with the current
 * state and storing the updated state in session storage.
 *
 * @param {Object} newState - The new state to update the current state with
 */
const updateState = (newState) => {
    Object.assign(state, newState);
    sessionStorage.setItem('state', JSON.stringify(state));
    console.log('Updated state:', state);
};


export { state, updateState };
