import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

import templatesJson from "../../../../../../../templates/json-api-builder-input-templates-endpoints-js/docs/json/v2/templates.json" with { type: "json" };

const createState = (bundle) => ({
    activeTab: "ast",
    groupLabel: bundle.technology ?? "endPoints.js",
    astText: JSON.stringify(bundle.estrees?.simple ?? {}, null, 2),
    layoutText: JSON.stringify(bundle.layouts?.simple ?? {}, null, 2),
    handlers: bundle.handlers ?? {}
});

const start = async () => {
    const state = createState(templatesJson);
    const initialText = state.astText ?? "";
    const editorInstances = await editors(initialText);
    addListeners({ editors: editorInstances, state });
    actions.buildJsAction();
};

start().catch(console.error);
