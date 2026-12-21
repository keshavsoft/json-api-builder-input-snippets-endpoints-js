import { updateWorkingAstFooter } from "../uiStatus.js";
// import hookEndpointSnippet from "./hookEndpointSnippet.js";

import declaration from "./declaration.js";
import usage from "./usage.js";

const startFunc = (getContext) => () => {
    const { editors, state } = getContext();
    try {
        const currentAst = JSON.parse(editors.workingAstEditor.getValue());
        const afterDeclaration = declaration(currentAst, state.workingLayout, state);
        const afterUsage = usage(afterDeclaration, state.workingLayout, state);

        console.log("afterUsage : ", afterUsage);

        const astText = JSON.stringify(afterUsage, null, 2);

        editors.workingAstEditor.setValue(astText);

        updateWorkingAstFooter(astText, "hooked");

        document.getElementById("selectedKeyId").textContent = `Renderer · JS (pending: ${state.fileName})`;
    } catch (err) {
        updateWorkingAstFooter(editors.workingAstEditor.getValue(), `error: ${err.message}`);
    };
};

export default startFunc;