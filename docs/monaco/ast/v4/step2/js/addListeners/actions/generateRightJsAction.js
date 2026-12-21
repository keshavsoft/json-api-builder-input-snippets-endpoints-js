import printWithLayout from "../../printWithLayout.js";
import { countLines, setStatus, updateRenderedJsFooter } from "./uiStatus.js";

const generateRightJsAction = (getContext) => () => {
    const { editors } = getContext();
    try {
        const workingAstEditor = editors.workingAstEditor.getValue();

        const currentAst = JSON.parse(workingAstEditor);
        const jsCode = printWithLayout(currentAst);
        editors.renderedJsEditor.setValue(jsCode);
        setStatus(`${countLines(jsCode)} lines`, "success");
        updateRenderedJsFooter(jsCode, "built");
    } catch (err) {
        console.log("err : ", err);
    };
};

export default generateRightJsAction;
