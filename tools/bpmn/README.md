# BPMN tools

Checks and renders the process models in [docs/03-architecture/bpmn](../../docs/03-architecture/bpmn).

```bash
npm install              # bpmn-js and bpmnlint, once
npm run lint             # check every model against the bpmnlint recommended rules
npm run render           # write an .svg next to every .bpmn, and redraw the process landscape
```

- `render.py` uses bpmn-js (the library behind bpmn.io and Camunda Modeler) in a headless browser. It stops with an error if a model cannot be read cleanly. It needs Playwright for Python (see `apps/webshop/requirements-dev.txt`).
- `landscape.py` draws `process-landscape.svg`. The process list is at the top of the file.
