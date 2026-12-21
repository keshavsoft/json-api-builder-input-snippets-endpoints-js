export const countLines = (text) => (text === "" ? 0 : text.split(/\r?\n/).length);

export const updateSourceFooter = (getContext, validityText = null) => {
    const { editors, state } = getContext();
    const footerEl = document.getElementById("sourceFooterId");
    if (!footerEl || !editors?.sourceEditor) return;
    const text = editors.sourceEditor.getValue();
    const modeLabel = state.activeTab === "ast" ? "AST (ESTree JSON)" : "Layout JSON";
    let status = validityText;
    if (!status) {
        try {
            JSON.parse(text);
            status = "valid JSON";
        } catch {
            status = "invalid JSON";
        }
    }
    const isOk = status === "valid JSON";
    const statusClass = isOk ? "editor-footer-status is-ok" : "editor-footer-status is-err";
    footerEl.innerHTML = `<span>${modeLabel}</span><span class="d-inline-flex align-items-center gap-2"><span>${countLines(text)} lines · ${text.length} chars</span><span class="${statusClass}">${status}</span></span>`;
};

export const updateGeneratedJsFooter = (getContext, jsText, statusText) => {
    const { state } = getContext();
    const footerEl = document.getElementById("generatedJsFooterId");
    if (!footerEl) return;
    const isOk = statusText === "built";
    const statusClass = isOk ? "editor-footer-status is-ok" : "editor-footer-status is-err";
    footerEl.innerHTML = `<span>JavaScript · ${state.groupLabel}</span><span class="d-inline-flex align-items-center gap-2"><span>${countLines(jsText)} lines · ${jsText.length} chars</span><span class="${statusClass}">${statusText}</span></span>`;
};

export const setStatus = (text, tone = "light") => {
    const badge = document.getElementById("statusBadgeId");
    if (!badge) return;
    badge.textContent = text;
    badge.className = `badge rounded-pill border match-count-badge text-bg-${tone}`;
};

export const saveCurrentBuffer = (getContext) => {
    const { editors, state } = getContext();
    if (state.activeTab === "ast") state.astText = editors.sourceEditor.getValue();
    else state.layoutText = editors.sourceEditor.getValue();
};

export const renderTabButtons = (state) => {
    document.getElementById("astTabButtonId").className =
        state.activeTab === "ast" ? "btn btn-primary" : "btn btn-outline-primary";
    document.getElementById("layoutTabButtonId").className =
        state.activeTab === "layout" ? "btn btn-primary" : "btn btn-outline-primary";
};
