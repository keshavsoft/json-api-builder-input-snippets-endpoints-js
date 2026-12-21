import guidelines from "./guidelines.json" with { type: "json" };
import handlerImportSimple from "./hono/handler/import/simple.estree.json" with { type: "json" };
import handlerConsumeSimple from "./hono/handler/consume/simple.estree.json" with { type: "json" };

export default Object.freeze({
    technology: "hono",
    guidelines: Object.freeze(guidelines),
    handler: Object.freeze({
        import: Object.freeze({
            simple: handlerImportSimple
        }),
        consume: Object.freeze({
            simple: handlerConsumeSimple
        })
    })
});
