// import common from "./common.js";

const startFunc = (baseAst, baseLayout, state) => {
    const opName = state.fileName;
    const prefix = (state.folderName || "").trim().replace(/^\/+|\/+$/g, "");
    const localName = `${prefix ? prefix.replace(/[^a-zA-Z0-9_$]/g, "") + "_" : ""}${opName}Handler`;
    const routePath = prefix ? `/${prefix}/${opName}` : `/${opName}`;

    const replacements = {
        raka: localName,
        poka: routePath
    };
    // console.log("replacements : ", replacements);
    const guidelines = state.snippets?.guidelines ?? {};
    const usageAst = state.snippets?.usage?.[opName];
    const insertIndexString = guidelines?.usage?.insertIndex;

    if (usageAst) {
        const blankLinesAfter = guidelines.usage?.blankLinesAfter ?? 0;

        window.ks.ast.hook.hookFunc(baseAst, insertIndexString, blankLinesAfter, usageAst, replacements);
    };

    return baseAst;
};

export default startFunc;
