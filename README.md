# Angular Web MCP Tools Demo

This repository demonstrates Angular's experimental `provideWebMcpTools` API introduced in Angular v22.

## What This Demo Shows

This app demonstrates how an Angular application can expose Web MCP tools, including:

- Registering tools with `provideWebMcpTools` during app configuration
- Tying tool registration to Angular's injector lifecycle
- Using Angular's DI system inside tool handlers with `inject`
- Reading signal-based application state from a service
- Returning MCP tool responses that an AI client can use
- Exposing multiple tools for the same app feature

The demo uses a small customer success screen with a selectable current user. The registered tools can summarize the current user, analyze account retention risk, and draft a customer success note from the same state shown in the Angular UI.

## Running the App

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

## Requirements

- Angular v22.0.0-next.11+
- Node.js 18+
- An MCP-capable client that can connect

## Related

- [Angular `provideWebMcpTools` commit](https://github.com/angular/angular/commit/3b0ae5fef0328477ee0f5d51980217e7c583a606)
