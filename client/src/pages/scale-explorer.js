import { RootNoteMenu } from "../components/root-note-menu.js";
import { ModeMenu } from "../components/mode-menu.js";

export const ScaleExplorer = {
    render: () => `
        <div class="container">
            <h1>Scale Explorer</h1>

            ${RootNoteMenu.render()}
            ${ModeMenu.render()}

            <button id="generate">Generate Scale</button>

            <div class="result" id="result"></div>
        </div>
    `,
        
    init: ({ state, updateState }) => {
        RootNoteMenu.init({ updateState });
        const button = document.getElementById('generate');
        button.addEventListener('click', () => fetchScale(state.root, state.mode));
  }
};

async function fetchScale(root, mode) {
    const encodedRoot = encodeURIComponent(root);
    const encodedMode = encodeURIComponent(mode);

    const res = await fetch(`/scale?root=${encodedRoot}&mode=${encodedMode}`);
    const data = await res.json();

    const result = document.getElementById('result');
    if (data.notes) {
        result.innerHTML = `<strong>${data.mode} scale from ${data.root}:</strong><br>` +
        data.notes.map(n => `${n.name} <small>(${n.role})</small>`).join(' – ');
    } else {
        result.textContent = "Could not generate scale.";
    }
};
