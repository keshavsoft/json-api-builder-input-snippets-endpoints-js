import left from "./left/index.js";
import right from "./right/index.js";

const startFunc = async (initialValue = "") => {
    const [sourceEditor, generatedJsEditor] = await Promise.all([
        left(initialValue),
        right("")
    ]);

    return { sourceEditor, generatedJsEditor };
};

export default startFunc;
