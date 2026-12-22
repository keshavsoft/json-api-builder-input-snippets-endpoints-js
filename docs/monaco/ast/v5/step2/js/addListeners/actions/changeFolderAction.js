const changeFolderAction = (getContext) => (_event, matchElement) => {
    getContext().state.folderName = matchElement.value;
};

export default changeFolderAction;
