import printWithLayout from "../../printWithLayout.js";

const channel = new BroadcastChannel("ks-endpoints-js-v1");

const buildJsAction = (getContext) => () => {
    const { editors } = getContext();

    try {
        console.log("editors : ", editors);

        const ast = JSON.parse(editors.sourceEditor.value);
        const jsCode = printWithLayout(ast);
        editors.generatedJsEditor.setLanguage("javascript");
        editors.generatedJsEditor.setValue(jsCode);
    } catch (err) {
    }
};

export default buildJsAction;
