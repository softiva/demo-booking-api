---
name: add-endpoint
description: Adds a new REST endpoint to the booking API following the project's module layout. Use when asked to add or change an API endpoint.
---
# Add an endpoint

1. Find the module the endpoint belongs to under `src/`. Create a new module only if none fits.
2. Add a DTO with validation decorators for the request body.
3. Put the business logic in the module's service. The controller only validates and delegates.
4. Add the route to the controller, with a clear status code for each outcome.
5. Add one e2e test for the happy path and one for the main failure case.
6. Run the tests and lint, and fix anything that fails.
