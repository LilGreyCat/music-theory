export const RootNoteMenu = {
    render: () => `
        <div class="root-note container">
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

    init: ({ updateState }) => {
        document.querySelector('.root-note.menu')
                .addEventListener('click', e => {
            if (e.target.className === "note") {
                updateState({ root: e.target.dataset.note });
            }
        });
    },
};
