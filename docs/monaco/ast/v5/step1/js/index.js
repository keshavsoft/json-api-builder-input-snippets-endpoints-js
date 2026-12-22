import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

import templatesJson from "https://keshavsoft.github.io/json-api-builder-input-templates-routes-js/json/v2/templates.json" with { type: "json" };

const start = async () => {
    // const state = createState(templatesJson);
    // const initialText = state.astText ?? "";
    const editorInstances = await editors(templatesJson.estree);
    addListeners({ editors: editorInstances });
    // actions.buildJsAction();
};

start().catch(console.error);
