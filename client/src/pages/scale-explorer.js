import { RootNoteMenu } from "../components/root-note-menu.js";
import { ModeMenu } from "../components/mode-menu.js";
import { fetchScale } from "../utils/fetch-scale.js";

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
        fetchScale(state.root, state.mode);

        RootNoteMenu.init({ state, updateState });
        ModeMenu.init({ state, updateState });
  }
};
