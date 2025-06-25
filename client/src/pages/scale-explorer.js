import { RootNoteMenu } from "../components/root-note-menu.js";
import { ModeMenu } from "../components/mode-menu.js";

export const ScaleExplorer = {
    render: (state) => `
        <div class="container">
            <h1>Scale Explorer</h1>
            ${RootNoteMenu.render()}
            ${ModeMenu.render(state)}
            <div class="scale-displayer wrapper" id="scale"></div>
        </div>
    `,
        
    init: ({ state, updateState }) => {
        RootNoteMenu.init({ state, updateState });
        ModeMenu.init({ state, updateState });
  }
};
