import changeFolderAction from "./actions/changeFolderAction.js";
import changeFileAction from "./actions/changeFileAction.js";
import hookJsAction from "./actions/hookJsAction/index.js";
import generateRightJsAction from "./actions/generateRightJsAction.js";
import copyJsAction from "./actions/copyJsAction.js";

let context = {};
const getContext = () => context;

export const actions = {
    setContext: (nextContext) => {
        context = nextContext;
    },
    changeFolderAction: changeFolderAction(getContext),
    changeFileAction: changeFileAction(getContext),
    hookJsAction: hookJsAction(getContext),
    generateRightJsAction: generateRightJsAction(getContext),
    copyJsAction: copyJsAction(getContext)
};

export default actions;
