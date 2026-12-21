import { saveCurrentBuffer, renderTabButtons, updateSourceFooter } from "./uiStatus.js";

const showAstTabAction = (getContext) => () => {
    const { editors, state } = getContext();
    if (state.activeTab === "ast") return;
    saveCurrentBuffer(getContext);
    state.activeTab = "ast";
    editors.sourceEditor.setValue(state.astText);
    renderTabButtons(state);
    updateSourceFooter(getContext);
};

export default showAstTabAction;
