import { generate, baseGenerator } from "https://cdn.jsdelivr.net/npm/astring@1.9.0/+esm";

const customGenerator = {
    ...baseGenerator,
    Program(node, state) {
        const indent = state.indent.repeat(state.indentLevel);
        const { lineEnd, writeComments } = state;

        if (writeComments && node.comments != null) {
            baseGenerator.Program.call(this, { ...node, body: [], trailingComments: null }, state);
        }

        const body = node.body;
        let prevEndLine = null;

        for (let i = 0; i < body.length; i++) {
            const stmt = body[i];

            if (prevEndLine !== null && stmt.loc) {
                const emptyLines = stmt.loc.start.line - prevEndLine - 1;
                if (emptyLines > 0) {
                    state.write(lineEnd.repeat(emptyLines));
                }
            }

            state.write(indent);
            this[stmt.type](stmt, state);
            state.write(lineEnd);

            prevEndLine = stmt.loc ? stmt.loc.end.line : null;
        }
    },
    ImportDeclaration(node, state) {
        state.write("import ");
        const { specifiers, attributes } = node;
        const { length } = specifiers;
        let i = 0;

        if (length > 0) {
            for (; i < length;) {
                if (i > 0) {
                    state.write(", ");
                }
                const specifier = specifiers[i];
                const type = specifier.type[6];
                if (type === "D") {
                    state.write(specifier.local.name, specifier);
                    i++;
                } else if (type === "N") {
                    state.write("* as " + specifier.local.name, specifier);
                    i++;
                } else {
                    break;
                }
            }

            if (i < length) {
                state.write("{ ");
                for (; ;) {
                    const specifier = specifiers[i];
                    const { name } = specifier.imported;
                    state.write(name, specifier);
                    if (name !== specifier.local.name) {
                        state.write(" as " + specifier.local.name);
                    }
                    if (++i < length) {
                        state.write(", ");
                    } else {
                        break;
                    }
                }
                state.write(" }");
            }

            state.write(" from ");
        }

        this.Literal(node.source, state);

        if (attributes && attributes.length > 0) {
            state.write(" with { ");
            for (let j = 0; j < attributes.length; j++) {
                this.ImportAttribute(attributes[j], state);
                if (j < attributes.length - 1) state.write(", ");
            }
            state.write(" }");
        }

        state.write(";");
    }
};

const printWithLayout = (ast) => {
    const output = generate(ast, {
        indent: "  ",
        lineEnd: "\n",
        generator: customGenerator
    });

    return output;
};

export default printWithLayout;