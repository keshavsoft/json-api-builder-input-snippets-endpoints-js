import { saveCurrentBuffer, renderTabButtons, updateSourceFooter } from "./uiStatus.js";

const showLayoutTabAction = (getContext) => () => {
    const { editors, state } = getContext();
    if (state.activeTab === "layout") return;
    saveCurrentBuffer(getContext);
    state.activeTab = "layout";
    editors.sourceEditor.setValue(state.layoutText);
    renderTabButtons(state);
    updateSourceFooter(getContext);
};

export default showLayoutTabAction;
