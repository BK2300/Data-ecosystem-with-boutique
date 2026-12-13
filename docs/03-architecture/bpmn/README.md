# BPMN models

The process models behind [04-business-processes.md](../04-business-processes.md). Each `.bpmn` file is the source (BPMN 2.0 XML with layout). Each `.svg` is drawn from it, so GitHub can show it.

| File | Level | What it shows |
| --- | --- | --- |
| [process-landscape.svg](process-landscape.svg) | 0 | All the shop's processes, and which model covers each one |
| [bp-01-portal-order-as-is.bpmn](bp-01-portal-order-as-is.bpmn) | 1 | An order from the flower portal, as it works today |
| [bp-02-direct-order-to-be.bpmn](bp-02-direct-order-to-be.bpmn) | 1 | An order on blomsterhusetkbh.dk, from start to end |
| [bp-03-order-and-pay-online.bpmn](bp-03-order-and-pay-online.bpmn) | 2 | The checkout and what the server does with the order |
| [bp-04-prepare-and-deliver.bpmn](bp-04-prepare-and-deliver.bpmn) | 2 | The shop's work, from paid orders to delivered bouquets |
| [bp-05-cancel-and-refund.bpmn](bp-05-cancel-and-refund.bpmn) | 2 | A customer cancels a paid order |

## Open and edit

- In the browser: drag a `.bpmn` file onto [demo.bpmn.io](https://demo.bpmn.io). Download the result and save it over the old file.
- On the computer: [Camunda Modeler](https://camunda.com/download/modeler/) (free) opens and saves the files as they are.
- Then run `npm run lint` and `npm run render` in [tools/bpmn](../../../tools/bpmn), so the pictures match the models.

## How to read the diagrams

| Element | Meaning |
| --- | --- |
| Pool (big box with a name on the left) | One party: Blomsterhuset, the customer, the portal, MobilePay, the email service |
| Lane (a row inside a pool) | Who does the work inside Blomsterhuset |
| Pool with no steps inside | An outside party we do not model (a "black box"), for example MobilePay |
| Rounded box | A task. The icon in the corner tells who does it: a person with a screen, a person by hand, an automatic service, or a message sent or received |
| Box with a thick border and **+** | A whole process that is modelled in its own diagram |
| Diamond with **X** | A choice: exactly one way is taken |
| Diamond with a pentagon | Wait for whichever event comes first |
| Circle | An event: thin = start, double = something happens on the way, thick = end. A clock is a time, an envelope is a message |
| Solid arrow | The order of the steps inside one pool |
| Dashed arrow | A message between two pools |

**Colours of the tasks:** blue = done automatically by the webshop, green = done by people in the shop, brown = the flower portal, white = the customer.

**Colours of the notes:** red = a problem today (pain point), blue = a business rule the design follows, orange = a gap or an open question, grey = extra information. Codes like A7 point to [kendte-indsigter.md](../../01-discovery/kendte-indsigter.md); ADR numbers point to [adr](../adr).
