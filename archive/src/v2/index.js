import guidelines from "./guidelines.json" with { type: "json" };
import createDeclaration from "./hono/declaration/create.estree.json" with { type: "json" };
import readDeclaration from "./hono/declaration/read.estree.json" with { type: "json" };
import updateDeclaration from "./hono/declaration/update.estree.json" with { type: "json" };
import deleteDeclaration from "./hono/declaration/delete.estree.json" with { type: "json" };
import createUsage from "./hono/usage/create.estree.json" with { type: "json" };
import readUsage from "./hono/usage/read.estree.json" with { type: "json" };
import updateUsage from "./hono/usage/update.estree.json" with { type: "json" };
import deleteUsage from "./hono/usage/delete.estree.json" with { type: "json" };

export default Object.freeze({
    technology: "hono",
    guidelines: Object.freeze(guidelines),
    import: Object.freeze({}),
    declaration: Object.freeze({
        create: createDeclaration,
        read: readDeclaration,
        update: updateDeclaration,
        delete: deleteDeclaration
    }),
    usage: Object.freeze({
        create: createUsage,
        read: readUsage,
        update: updateUsage,
        delete: deleteUsage
    })
});
