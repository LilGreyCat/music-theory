export const ScaleStep = {
    render: (note, role) => `
        <div class="scale-step">
            <span class="note"><strong>${note}</strong></span>
            <span class="role"><small>${role}</small></span>
        </div>
    `,
};
