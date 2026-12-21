import buildJsAction from "./actions/buildJsAction.js";
import copyJsAction from "./actions/copyJsAction.js";

let context = {};
const getContext = () => context;

export const actions = {
    setContext: (nextContext) => {
        context = nextContext;
    },
    buildJsAction: buildJsAction(getContext),
    copyJsAction: copyJsAction(getContext)
};

export default actions;