// import common from "./common.js";

const startFunc = (baseAst, guidelines, state) => {
    const opName = state.fileName;
    const prefix = (state.folderName || "").trim().replace(/^\/+|\/+$/g, "");
    const localName = `${prefix ? prefix.replace(/[^a-zA-Z0-9_$]/g, "") + "_" : ""}${opName}Handler`;

    const declarationAst = state.snippets?.declaration?.[opName];

    const insertIndexString = guidelines?.declaration?.insertIndex;

    if (declarationAst) {
        const blankLinesAfter = state.snippets?.guidelines?.declaration?.blankLinesAfter ?? 0;

        const replacements = {
            poka: localName
        };

        window.ks.ast.hook.hookFunc(baseAst, insertIndexString, blankLinesAfter, declarationAst, replacements);
    };

    return baseAst;
};

export default startFunc;
