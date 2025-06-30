import { ScaleStep } from "../components/scale-step";

/**
 * Fetches the scale for the given root and mode, and populates the
 * #scale element with the rendered scale.
 * 
 * @param {string} root - The root note of the scale.
 * @param {string} mode - The mode of the scale.
 */
export const fetchScale = async (root, mode) => {
    if (!root || !mode) {
        return;
    }
    
    const encodedRoot = encodeURIComponent(root);
    const encodedMode = encodeURIComponent(mode);

    const res = await fetch(`/scale?root=${encodedRoot}&mode=${encodedMode}`);
    const data = await res.json();

    populateScale(data);
};

    /**
     * Populates the #scale element with a rendered scale based on the
     * given data. The data object should contain the following properties:
     * 
     * - root: The root note of the scale.
     * - mode: The mode of the scale.
     * - notes: An array of objects, each with "name" and "role" properties,
     *          representing the notes of the scale.
     * 
     * If the data object does not contain the "notes" property, this
     * function will display an error message instead.
     * 
     * @param {Object} data - The data object containing the scale
     *                        information.
     */
const populateScale = (data) => {
    const label = `
        <label for="scale menu">
            <strong>${data.mode}</strong>
            scale from
            <strong>${data.root}</strong>
        </label>
    `;
    
    const scale = document.getElementById('scale');
    
    if (data.notes) {
        scale.innerHTML = label + `<div class="scale-container">`
        + data.notes.map(n => `${ScaleStep.render(n.name, n.role)}`)
        .join('') + `</div>`;
    } else {
        scale.textContent = "error: Could not generate scale.";
    }
};
