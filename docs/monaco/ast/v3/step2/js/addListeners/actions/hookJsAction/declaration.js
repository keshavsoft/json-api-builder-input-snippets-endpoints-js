// import { JSONPath } from 'https://cdn.jsdelivr.net/npm/jsonpath-plus@11.3.0/+esm';

import insertStatementAndShift from "./insertStatementAndShift.js";

const replacePlaceholders = (node, replacements) => {
    const raw = JSON.stringify(node);
    let updated = raw;
    for (const [token, value] of Object.entries(replacements)) {
        updated = updated.split(token).join(value);
    }
    return JSON.parse(updated);
};

const startFunc = (baseAst, guidelines, state) => {
    const opName = state.fileName;
    const prefix = (state.folderName || "").trim().replace(/^\/+|\/+$/g, "");
    const localName = `${prefix ? prefix.replace(/[^a-zA-Z0-9_$]/g, "") + "_" : ""}${opName}Handler`;
    const routePath = prefix ? `/${prefix}/${opName}` : `/${opName}`;

    const replacements = {
        __LOCAL_NAME__: localName,
        __ROUTE_PATH__: routePath
    };

    const declarationAst = state.snippets?.declaration?.[opName];

    const knowledge = window.ks.ast.knowledge.analyzeAst(baseAst);
    const insertIndex = guidelines?.declaration?.insertIndex;
    // const k2 = eval(k1);
    // console.log("JSONPath : ",);

    // const startIndex = knowledge?.variableDeclaration?.endIndex;
    const startIndex = eval(insertIndex);

    if (declarationAst) {
        const declarationToInsert = replacePlaceholders(declarationAst, replacements);
        const insertIndex = Number.isInteger(startIndex) ? startIndex + 1 : baseAst.body.length;
        const blankLinesAfter = state.snippets?.guidelines?.declaration?.blankLinesAfter ?? 0;

        insertStatementAndShift(baseAst, insertIndex, declarationToInsert, blankLinesAfter);
    };

    return baseAst;
};

export default startFunc;
