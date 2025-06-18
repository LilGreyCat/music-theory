export const testPage = {
    render: () => `
        <div class="container">
            <h1>Scale Explorer</h1>

            <label for="root">Root Note:</label>
            <select id="root">
                <option>C</option>
                <option>C#</option>
                <option>D</option>
                <option>Eb</option>
                <option>E</option>
                <option>F</option>
                <option>F#</option>
                <option>G</option>
                <option>Ab</option>
                <option>A</option>
                <option>Bb</option>
                <option>B</option>
            </select>

            <label for="mode">Mode:</label>
            <select id="mode">
                <option>Ionian</option>
                <option>Dorian</option>
                <option>Phrygian</option>
                <option>Lydian</option>
                <option>Mixolydian</option>
                <option>Aeolian</option>
                <option>Locrian</option>
            </select>

            <button id="generate">Generate Scale</button>

            <div class="result" id="result"></div>
        </div>
    `,
        
    init: () => {
        const button = document.getElementById('generate');
        button.addEventListener('click', fetchScale);
  }
};

async function fetchScale() {
    const root = document.getElementById('root').value;
    const mode = document.getElementById('mode').value;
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
}
