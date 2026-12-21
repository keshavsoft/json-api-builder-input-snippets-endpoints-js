import MonacoEditor from "../../monaco/MonacoEditor.js";

const createEditor = (elementId, value, language, readOnly = false) =>
    new MonacoEditor({
        elementId,
        language,
        value,
        options: { readOnly }
    }).initialize();

const startFunc = async ({ proofAstText, proofLayoutText, workingAstText }) => {
    const [proofAstEditor, proofLayoutEditor, workingAstEditor, renderedJsEditor] = await Promise.all([
        createEditor("proofAstEditorId", proofAstText, "json", true),
        createEditor("proofLayoutEditorId", proofLayoutText, "json", true),
        createEditor("workingAstEditorId", workingAstText, "json", false),
        createEditor("renderedJsEditorId", "", "javascript", true)
    ]);

    return { proofAstEditor, proofLayoutEditor, workingAstEditor, renderedJsEditor };
};

export default startFunc;
