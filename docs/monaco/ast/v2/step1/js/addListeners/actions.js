import showAstTabAction from "./actions/showAstTabAction.js";
import showLayoutTabAction from "./actions/showLayoutTabAction.js";
import buildJsAction from "./actions/buildJsAction.js";
import copyJsAction from "./actions/copyJsAction.js";

let context = {};
const getContext = () => context;

export const actions = {
    setContext: (nextContext) => {
        context = nextContext;
    },
    showAstTabAction: showAstTabAction(getContext),
    showLayoutTabAction: showLayoutTabAction(getContext),
    buildJsAction: buildJsAction(getContext),
    copyJsAction: copyJsAction(getContext)
};

export default actions;
