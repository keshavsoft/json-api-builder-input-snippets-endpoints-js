import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";

import templatesJson from "https://keshavsoft.github.io/json-api-builder-input-templates-endpoints-js/json/v2/templates.json" with { type: "json" };
import snippetsJson from "https://keshavsoft.github.io/json-api-builder-input-snippets-endpoints-js/json/v1/snippets.json" with { type: "json" };

const renderHandlerDropdown = (handlers, selectedName) => {
    const selectEl = document.getElementById("fileNameSelectId");
    if (!selectEl) return;
    selectEl.innerHTML = Object.keys(handlers)
        .map((name) => `<option value="${name}" ${name === selectedName ? "selected" : ""}>${name}.js</option>`)
        .join("");
};

const createState = () => {
    const handlers = templatesJson.handlers ?? {};
    const firstHandler = Object.keys(handlers)[0] ?? "create";
    return {
        folderName: "handlers",
        fileName: firstHandler,
        proofAst: null,
        proofLayout: {},
        workingAst: null,
        workingLayout: {},
        snippets: snippetsJson,
        handlers
    };
};

const start = async () => {
    const state = createState();
    renderHandlerDropdown(state.handlers, state.fileName);

    try {
        const saved = JSON.parse(localStorage.getItem("ks-endpoints-js-v1") || "null");
        if (saved?.ast) {
            state.proofAst = saved.ast;
            state.proofLayout = saved.layout ?? {};
            state.workingAst = structuredClone(saved.ast);
            state.workingLayout = structuredClone(saved.layout ?? {});
        }
    } catch {
        // ignore storage errors
    }

    const proofAstText = state.proofAst ? JSON.stringify(state.proofAst, null, 2) : "// Build endPoints.js in Step 1 first";
    const proofLayoutText = JSON.stringify(state.proofLayout, null, 2);
    const workingAstText = state.workingAst ? JSON.stringify(state.workingAst, null, 2) : "";

    const editorInstances = await editors({ proofAstText, proofLayoutText, workingAstText });
    addListeners({ editors: editorInstances, state });

    const channel = new BroadcastChannel("ks-endpoints-js-v1");
    channel.onmessage = (event) => {
        const { type, ast, layout } = event.data ?? {};
        if (type !== "endpoints-js" || !ast) return;
        state.proofAst = ast;
        state.proofLayout = layout ?? {};
        state.workingAst = structuredClone(ast);
        state.workingLayout = structuredClone(layout ?? {});

        editorInstances.proofAstEditor.setValue(JSON.stringify(ast, null, 2));
        editorInstances.proofLayoutEditor.setValue(JSON.stringify(layout ?? {}, null, 2));
        editorInstances.workingAstEditor.setValue(JSON.stringify(ast, null, 2));
        editorInstances.renderedJsEditor.setValue("");
    };
};

start().catch(console.error);
