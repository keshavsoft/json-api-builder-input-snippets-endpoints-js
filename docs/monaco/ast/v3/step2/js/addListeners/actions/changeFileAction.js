const changeFileAction = (getContext) => (_event, matchElement) => {
    getContext().state.fileName = matchElement.value;
};

export default changeFileAction;
