import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";

import snippetsJson from "../../../../../json/v2/snippets.json" with { type: "json" };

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
