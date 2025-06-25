import { ScaleStep } from "../components/scale-step";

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
