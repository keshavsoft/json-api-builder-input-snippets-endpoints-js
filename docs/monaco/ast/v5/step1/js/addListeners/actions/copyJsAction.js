const copyWithFeedback = async (text, targetEl) => {
    await navigator.clipboard.writeText(text);
    const originalText = targetEl.textContent;
    targetEl.textContent = "Copied!";
    window.setTimeout(() => { targetEl.textContent = originalText; }, 1200);
};

const copyJsAction = (getContext) => (_event, matchElement) => {
    copyWithFeedback(getContext().editors.generatedJsEditor.getValue(), matchElement);
};

export default copyJsAction;
