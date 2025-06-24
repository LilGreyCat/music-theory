import { fetchScale } from "../utils/fetch-scale.js";

export const ModeMenu = {
    render: () => `
        <div class="mode wrapper">
            <label for="mode menu">Pick a <strong>mode</strong></label>
            <div class="mode menu">
                <span class="mode" data-mode="Ionian">I</span>
                <span class="mode" data-mode="Dorian">II</span>
                <span class="mode" data-mode="Phrygian">III</span>
                <span class="mode" data-mode="Lydian">IV</span>
                <span class="mode" data-mode="Mixolydian">V</span>
                <span class="mode" data-mode="Aeolian">VI</span>
                <span class="mode" data-mode="Locrian">VII</span>
            </div>
            <div class="mode-displayer"></div>
        </div>
    `,

    init: ({ state, updateState }) => {
        document.querySelector('.mode.menu')
            .addEventListener('click', e => {
                if (e.target.className === "mode") {
                    const modes = document.querySelectorAll('.mode.menu .mode');
                    modes.forEach(mode => mode.classList.remove('active'));
                    e.target.classList.add('active');
                    updateState({ mode: e.target.dataset.mode });
                    fetchScale(state.root, state.mode);
                }
            });
    },
};
