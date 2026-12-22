import declaration from "./declaration.js";
import usage from "./usage.js";

const startFunc = (getContext) => () => {
    const { editors, state, snippetsJson } = getContext();
    try {
        const currentAst = JSON.parse(editors.workingAstEditor.getValue());
        const afterDeclaration = declaration(currentAst, snippetsJson?.guidelines, state);
        const afterUsage = usage(afterDeclaration, state.workingLayout, state);

        const astText = JSON.stringify(afterUsage, null, 2);

        editors.workingAstEditor.setValue(astText);
    } catch (err) {
        updateWorkingAstFooter(editors.workingAstEditor.getValue(), `error: ${err.message}`);
    };
};

export default startFunc;