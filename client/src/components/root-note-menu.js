import { fetchScale } from "../utils/fetch-scale.js";

export const RootNoteMenu = {
    render: () => `
        <div class="root-note wrapper">
            <label for="root-note menu">Pick a <strong>root note</strong></label>
            <div class="root-note menu">
                <span class="note" data-note="C">C</span>
                <span class="note" data-note="C#">C♯</span>
                <span class="note" data-note="D">D</span>
                <span class="note" data-note="D#">D♯</span>
                <span class="note" data-note="E">E</span>
                <span class="note" data-note="F">F</span>
                <span class="note" data-note="F#">F♯</span>
                <span class="note" data-note="G">G</span>
                <span class="note" data-note="G#">G♯</span>
                <span class="note" data-note="A">A</span>
                <span class="note" data-note="A#">A♯</span>
                <span class="note" data-note="B">B</span>
            </div>
        </div>
    `,

    init: ({ state, updateState }) => {
        applyActiveClass(state);
        handleRootNoteMenu(state, updateState);
    },
};

const applyActiveClass = (state) => {
    if (state.root) {
            document.querySelectorAll('[data-note]').forEach(el => {
                if (el.dataset.note === state.root) {
                    el.classList.add('active');
                } else {
                    el.classList.remove('active');
                }
            });
        }
};

const handleRootNoteMenu = (state, updateState) => {
     document.querySelector('.root-note.menu').addEventListener('click', e => {
        if (e.target.className === "note") {
            const notes = document.querySelectorAll('.root-note.menu .note');
            notes.forEach(note => note.classList.remove('active'));
            e.target.classList.add('active');
            updateState({ root: e.target.dataset.note });
            fetchScale(state.root, state.mode);
        }
    });
};
