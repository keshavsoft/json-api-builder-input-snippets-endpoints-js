import { updateWorkingAstFooter } from "../uiStatus.js";
import hookEndpointSnippet from "./hookEndpointSnippet.js";

const startFunc = (getContext) => () => {
    const { editors, state } = getContext();
    try {
        const currentAst = JSON.parse(editors.workingAstEditor.getValue());
        const { hookedAst, hookedLayout } = hookEndpointSnippet(currentAst, state.workingLayout, state);
        state.workingAst = hookedAst;
        state.workingLayout = hookedLayout;

        const astText = JSON.stringify(hookedAst, null, 2);

        editors.workingAstEditor.setValue(astText);

        updateWorkingAstFooter(astText, "hooked");

        document.getElementById("selectedKeyId").textContent = `Renderer · JS (pending: ${state.fileName})`;
    } catch (err) {
        updateWorkingAstFooter(editors.workingAstEditor.getValue(), `error: ${err.message}`);
    };
};

export default startFunc;