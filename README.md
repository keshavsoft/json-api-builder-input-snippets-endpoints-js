# json-api-builder-input-snippets-endpoints-js

[![npm version](https://img.shields.io/npm/v/json-api-builder-input-snippets-endpoints-js.svg)](https://www.npmjs.com/package/json-api-builder-input-snippets-endpoints-js)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-blue)](https://keshavsoft.github.io/json-api-builder-input-snippets-endpoints-js/)
[![Snippets Docs](https://img.shields.io/badge/unified-Snippets%20Docs-indigo)](https://keshavsoft.github.io/json-api-builder-input-snippets-docs/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/json-api-builder-input-snippets-endpoints-js)

> Hono `endPoints.js` ESTree AST snippets (`import`, `declaration`, `usage`) and `ast-knowledge` insertion guidelines for KeshavSoft JSON API Builder.

**Hono · ESTree · JSON · ESM**

## Story

In the JSON API Builder pipeline (`app.js` → `routes.js` → `endPoints.js`), `endPoints.js` is the terminating layer where HTTP requests are handled.

This package organizes `endPoints.js` snippets by role:
- `import` — optional module imports
- `declaration` — inline handler declarations (`create`, `read`, `update`, `delete`)
- `usage` — route registrations (`endPoints.post`, `endPoints.get`, `endPoints.put`, `endPoints.delete`)
- `guidelines` — `ast-knowledge` insertion anchors for `import`, `declaration`, and `usage`

## Install

```bash
npm install json-api-builder-input-snippets-endpoints-js
```

## Usage

```js
import snippets from "json-api-builder-input-snippets-endpoints-js";

console.log(snippets.technology);
console.log(snippets.guidelines);
console.log(snippets.declaration);
console.log(snippets.usage);
```

## Explore

- [Documentation home](https://keshavsoft.github.io/json-api-builder-input-snippets-endpoints-js/)
- [AST Studio (v2)](https://keshavsoft.github.io/json-api-builder-input-snippets-endpoints-js/monaco/ast/v2/)
- [JSON bundle (v2)](https://keshavsoft.github.io/json-api-builder-input-snippets-endpoints-js/json/v2/snippets.json)

## Related packages

- [json-api-builder-input-templates-endpoints-js](https://github.com/keshavsoft/json-api-builder-input-templates-endpoints-js)
- [json-api-builder-input-snippets-routes-js](https://github.com/keshavsoft/json-api-builder-input-snippets-routes-js)
- [json-api-builder-input-snippets-app-js](https://github.com/keshavsoft/json-api-builder-input-snippets-app-js)
- [ast-knowledge](https://github.com/keshavsoft/ast-knowledge)

## Links

- [GitHub](https://github.com/keshavsoft/json-api-builder-input-snippets-endpoints-js)
- [npm](https://www.npmjs.com/package/json-api-builder-input-snippets-endpoints-js)
- [Issues](https://github.com/keshavsoft/json-api-builder-input-snippets-endpoints-js/issues)

## License

MIT.
