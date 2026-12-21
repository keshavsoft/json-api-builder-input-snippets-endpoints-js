import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = ({ editors, state, snippetsJson }, container = document.body) => {
    actions.setContext({ editors, state, snippetsJson });

    window.ks.domPrimitive.bindings.bindEvents(container, bindings, actions);
};

export default startFunc;