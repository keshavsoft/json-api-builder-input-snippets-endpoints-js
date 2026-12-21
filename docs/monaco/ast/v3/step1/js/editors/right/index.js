import MonacoEditor from "../../../monaco/MonacoEditor.js";

const startFunc = async (initialValue = "") => {
    const editor = new MonacoEditor({
        elementId: "generatedJsEditorId",
        language: "javascript",
        value: initialValue
    });

    return editor.initialize();
};

export default startFunc;
