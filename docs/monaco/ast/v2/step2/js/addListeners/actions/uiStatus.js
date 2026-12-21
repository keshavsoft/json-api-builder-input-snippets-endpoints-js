export const countLines = (text) => (text === "" ? 0 : text.split(/\r?\n/).length);

export const setStatus = (text, tone = "light") => {
    const badge = document.getElementById("statusBadgeId");
    if (!badge) return;
    badge.textContent = text;
    badge.className = `badge rounded-pill border match-count-badge text-bg-${tone}`;
};

export const updateWorkingAstFooter = (text, statusText) => {
    const footerEl = document.getElementById("workingAstFooterId");
    if (!footerEl) return;
    const isOk = statusText === "hooked" || statusText === "ready";
    const statusClass = isOk ? "editor-footer-status is-ok" : "editor-footer-status is-err";
    footerEl.innerHTML = `<span>Working AST (single source of truth)</span><span class="d-inline-flex align-items-center gap-2"><span>${countLines(text)} lines</span><span class="${statusClass}">${statusText}</span></span>`;
};

export const updateRenderedJsFooter = (text, statusText) => {
    const footerEl = document.getElementById("renderedJsFooterId");
    if (!footerEl) return;
    const isOk = statusText === "built";
    const statusClass = isOk ? "editor-footer-status is-ok" : "editor-footer-status is-err";
    footerEl.innerHTML = `<span>Rendered JS</span><span class="d-inline-flex align-items-center gap-2"><span>${countLines(text)} lines</span><span class="${statusClass}">${statusText}</span></span>`;
};
