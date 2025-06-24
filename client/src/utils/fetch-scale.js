export const fetchScale = async (root, mode) => {
    if (!root || !mode) {
        return;
    }
    
    const encodedRoot = encodeURIComponent(root);
    const encodedMode = encodeURIComponent(mode);

    const res = await fetch(`/scale?root=${encodedRoot}&mode=${encodedMode}`);
    const data = await res.json();

    const scale = document.getElementById('scale');
    if (data.notes) {
        scale.innerHTML = `<strong>${data.mode} scale from ${data.root}:</strong><br>` +
        data.notes.map(n => `${n.name} <small>(${n.role})</small>`).join(' – ');
    } else {
        scale.textContent = "Could not generate scale.";
    }
};
