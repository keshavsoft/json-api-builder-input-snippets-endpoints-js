import MonacoEditor from "../../../monaco/MonacoEditor.js";

const startFunc = async (indexJson = {}) => {
    const editor = new MonacoEditor({
        elementId: "jsResultEditorId",
        language: "json",
        value: JSON.stringify(indexJson, null, 2)
    });

    return editor.initialize();
};

export default startFunc;
