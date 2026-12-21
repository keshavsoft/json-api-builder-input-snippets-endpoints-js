import printWithLayout from "../../printWithLayout.js";
import { countLines, setStatus, updateRenderedJsFooter } from "./uiStatus.js";

const generateRightJsAction = (getContext) => () => {
    const { editors, state } = getContext();
    try {
        const currentAst = JSON.parse(editors.workingAstEditor.getValue());
        const jsCode = printWithLayout(currentAst, state.workingLayout ?? {});
        editors.renderedJsEditor.setValue(jsCode);
        setStatus(`${countLines(jsCode)} lines`, "success");
        updateRenderedJsFooter(jsCode, "built");
    } catch (err) {
        setStatus("error", "danger");
        editors.renderedJsEditor.setValue(`// Error generating JS:\n// ${err.message}`);
        updateRenderedJsFooter("", "error");
    }
};

export default generateRightJsAction;
