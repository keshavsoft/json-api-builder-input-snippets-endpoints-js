import insertStatementAndShift from "./insertStatementAndShift.js";

const replacePlaceholders = (node, replacements) => {
    const raw = JSON.stringify(node);
    let updated = raw;
    for (const [token, value] of Object.entries(replacements)) {
        updated = updated.split(token).join(value);
    }
    return JSON.parse(updated);
};

const startFunc = (baseAst, baseLayout, state) => {
    const opName = state.fileName;
    const prefix = (state.folderName || "").trim().replace(/^\/+|\/+$/g, "");
    const localName = `${prefix ? prefix.replace(/[^a-zA-Z0-9_$]/g, "") + "_" : ""}${opName}Handler`;
    const routePath = prefix ? `/${prefix}/${opName}` : `/${opName}`;

    const replacements = {
        __LOCAL_NAME__: localName,
        __ROUTE_PATH__: routePath
    };
    // console.log("state : ", state);
    const guidelines = state.snippets?.guidelines ?? {};
    const usageAst = state.snippets?.usage?.[opName];

    const knowledge = window.ks.ast.knowledge.analyzeAst(baseAst);
    const insertIndex = guidelines?.usage?.insertIndex;
    // const startIndex = knowledge?.exports?.startIndex;
    // console.log("knowledge : ", knowledge, baseAst);

    const startIndex = eval(insertIndex);


    if (usageAst) {
        const usageToInsert = replacePlaceholders(usageAst, replacements);
        const blankLinesAfter = guidelines.usage?.blankLinesAfter ?? 0;
        insertStatementAndShift(baseAst, startIndex, usageToInsert, blankLinesAfter);
    };

    return baseAst;
};

export default startFunc;
