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
    if (rule.insertAfter === "imports.endIndex") {
        return knowledge.imports.endIndex >= 0
            ? knowledge.imports.endIndex + 1
            : (rule.fallbackIndex ?? 0);
    }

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

const hookHandler = (baseAst, baseLayout, state) => {
    const handlerName = state.fileName || "create";
    const handlerMeta = state.handlers?.[handlerName] ?? {};
    const httpMethod = handlerMeta.method ?? "get";
    const folder = (state.folderName || "handlers").trim() || "handlers";
    const localName = `${handlerName.replace(/[^a-zA-Z0-9_$]/g, "")}Handler`;
    const importPath = `./${folder}/${handlerName}.js`;
    const routePath = `/${handlerName}`;

    const guidelines = state.snippets?.guidelines ?? {};
    const importAst = state.snippets?.handler?.import?.simple;
    const consumeAst = state.snippets?.handler?.consume?.simple;

    const replacements = {
        __LOCAL_NAME__: localName,
        __IMPORT_PATH__: importPath,
        __ROUTE_PATH__: routePath,
        __HTTP_METHOD__: httpMethod
    };

    const body = [...(baseAst.body ?? [])];
    const blankLinesBefore = [...(baseLayout?.blankLinesBefore ?? body.map(() => 0))];
    const knowledge = window.ks.ast.knowledge.analyzeAst(baseAst);

    if (consumeAst) {
        const consumeRule = guidelines.consume ?? {};
        const consumeIdx = resolveInsertIndex(knowledge, consumeRule);
        const resolvedConsume = replacePlaceholders(consumeAst, replacements);
        const consumeStmts = resolvedConsume.type === "Program" ? resolvedConsume.body : [resolvedConsume];
        const gap = consumeRule.blankLinesBefore ?? 1;
        body.splice(consumeIdx, 0, ...consumeStmts);
        blankLinesBefore.splice(consumeIdx, 0, ...consumeStmts.map((_, idx) => (idx === 0 ? gap : 0)));
    }

    if (importAst) {
        const importRule = guidelines.import ?? {};
        const importIdx = resolveInsertIndex(knowledge, importRule);
        const resolvedImport = replacePlaceholders(importAst, replacements);
        const importStmts = resolvedImport.type === "Program" ? resolvedImport.body : [resolvedImport];
        const gap = importRule.blankLinesBefore ?? 0;
        body.splice(importIdx, 0, ...importStmts);
        blankLinesBefore.splice(importIdx, 0, ...importStmts.map(() => gap));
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
        const { hookedAst, hookedLayout } = hookHandler(currentAst, state.workingLayout, state);
        state.workingAst = hookedAst;
        state.workingLayout = hookedLayout;
        const astText = JSON.stringify(hookedAst, null, 2);
        editors.workingAstEditor.setValue(astText);
        updateWorkingAstFooter(astText, "hooked");
        document.getElementById("selectedKeyId").textContent = `Renderer · JS (pending: ./${state.folderName}/${state.fileName}.js)`;
    } catch (err) {
        updateWorkingAstFooter(editors.workingAstEditor.getValue(), `error: ${err.message}`);
    }
};

export default hookJsAction;
