import { updateWorkingAstFooter } from "./uiStatus.js";

const replacePlaceholders = (node, replacements) => {
    const raw = JSON.stringify(node);
    let updated = raw;
    for (const [token, value] of Object.entries(replacements)) {
        updated = updated.split(token).join(value);
    }
    return JSON.parse(updated);
};

const resolveInsertIndex = (knowledge, rule = {}) => {
    if (rule.insertAfter === "routeCalls[scope=program].last.index") {
        const programCalls = (knowledge.routeCalls ?? []).filter((call) => call.scope === "program");
        if (programCalls.length > 0) {
            return programCalls[programCalls.length - 1].index + 1;
        }
    }

    if (rule.fallbackBefore === "exports.defaultExport.index" && knowledge.exports.defaultExport) {
        return knowledge.exports.defaultExport.index;
    }

    return knowledge.summary.totalStatements;
};

const hookEndpointSnippet = (baseAst, baseLayout, state) => {
    const opName = state.fileName || "create";
    const prefix = (state.folderName || "").trim().replace(/^\/+|\/+$/g, "");
    const localName = `${prefix ? prefix.replace(/[^a-zA-Z0-9_$]/g, "") + "_" : ""}${opName}Handler`;
    const routePath = prefix ? `/${prefix}/${opName}` : `/${opName}`;

    const guidelines = state.snippets?.guidelines ?? {};
    const declarationAst = state.snippets?.declaration?.[opName];
    const usageAst = state.snippets?.usage?.[opName];

    const replacements = {
        __LOCAL_NAME__: localName,
        __ROUTE_PATH__: routePath
    };

    const body = [...(baseAst.body ?? [])];
    const blankLinesBefore = [...(baseLayout?.blankLinesBefore ?? body.map(() => 0))];
    const knowledge = window.ks.ast.knowledge.analyzeAst(baseAst);

    const insertIdx = resolveInsertIndex(knowledge, guidelines.declaration ?? guidelines.usage ?? {});
    const stmts = [];
    const gaps = [];

    if (declarationAst) {
        stmts.push(replacePlaceholders(declarationAst, replacements));
        gaps.push(guidelines.declaration?.blankLinesBefore ?? 1);
    }

    if (usageAst) {
        stmts.push(replacePlaceholders(usageAst, replacements));
        gaps.push(guidelines.usage?.blankLinesBefore ?? 1);
    }

    if (stmts.length > 0) {
        body.splice(insertIdx, 0, ...stmts);
        blankLinesBefore.splice(insertIdx, 0, ...gaps);
    }

    return {
        hookedAst: { ...baseAst, body },
        hookedLayout: { ...baseLayout, blankLinesBefore }
    };
};

const hookJsAction = (getContext) => () => {
    const { editors, state } = getContext();
    try {
        const currentAst = JSON.parse(editors.workingAstEditor.getValue());
        const { hookedAst, hookedLayout } = hookEndpointSnippet(currentAst, state.workingLayout, state);
        state.workingAst = hookedAst;
        state.workingLayout = hookedLayout;
        const astText = JSON.stringify(hookedAst, null, 2);
        editors.workingAstEditor.setValue(astText);
        updateWorkingAstFooter(astText, "hooked");
        document.getElementById("selectedKeyId").textContent = `Renderer · JS (pending: ${state.fileName})`;
    } catch (err) {
        updateWorkingAstFooter(editors.workingAstEditor.getValue(), `error: ${err.message}`);
    }
};

export default hookJsAction;
