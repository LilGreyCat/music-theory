export const ScaleStep = {
    render: (note, role) => `
        <div class="scale-step">
            <span class="note"><strong>
                ${
                    note.includes("##")
                        ? note.replace(/##/g, "𝄪")
                        : note.replace(/#/g, "♯").replace(/b/g, "♭")
                }
            </strong></span>
            <span class="role"><small>${role}</small></span>
        </div>
    `,
};
