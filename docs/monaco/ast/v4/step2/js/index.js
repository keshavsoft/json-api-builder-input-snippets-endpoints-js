import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";

import templatesJson from "https://keshavsoft.github.io/json-api-builder-input-templates-routes-js/json/v2/templates.json" with { type: "json" };

import snippetsJson from "../../../../../json/v4/snippets.json" with { type: "json" };

const renderOpsDropdown = (usage, selectedName) => {
    const selectEl = document.getElementById("fileNameSelectId");
    if (!selectEl) return;
    selectEl.innerHTML = Object.keys(usage)
        .map((name) => {
            const method = usage[name]?.expression?.callee?.property?.name ?? "";
            const label = method ? `${name} (${method.toUpperCase()})` : name;
            return `<option value="${name}" ${name === selectedName ? "selected" : ""}>${label}</option>`;
        })
        .join("");
};

const createState = () => {
    const usage = snippetsJson.usage ?? {};
    const firstOp = Object.keys(usage)[0] ?? "create";
    return {
        folderName: "",
        fileName: firstOp,
        proofAst: null,
        proofLayout: {},
        workingAst: null,
        workingLayout: {},
        snippets: snippetsJson
    };
};

const start = async () => {
    const state = createState();
    renderOpsDropdown(state.snippets.usage ?? {}, state.fileName);

    const editorInstances = await editors({
        proofAstText: JSON.stringify(templatesJson?.estree, null, 2),
        workingAstText: JSON.stringify(templatesJson?.estree, null, 2)
    });

    addListeners({ editors: editorInstances, state, snippetsJson });
};

start().catch(console.error);
