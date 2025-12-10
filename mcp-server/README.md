# Angular Signals Examples MCP Server

An MCP (Model Context Protocol) server that exposes 60+ Angular Signals examples for AI assistants.

## Features

This MCP server provides tools to:

- **List Categories**: Browse 7 example categories (Signals, Linked Signals, Resource API, Defer Blocks, Control Flow, Signal Forms, Advanced)
- **List Examples**: Get all examples or filter by category
- **Get Example Code**: Retrieve full source code for any example
- **Search Examples**: Find examples by keyword
- **API Reference**: Quick reference for Angular Signals APIs

## Installation

```bash
cd mcp-server
npm install
npm run build
```

## Usage

### With Claude Desktop

Add to your Claude Desktop configuration (`~/.claude/claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "angular-signals-examples": {
      "command": "node",
      "args": ["/path/to/angular-signals-examples/mcp-server/dist/index.js"]
    }
  }
}
```

### With Claude Code

Add to your project's `.mcp.json`:

```json
{
  "mcpServers": {
    "angular-signals-examples": {
      "command": "node",
      "args": ["./mcp-server/dist/index.js"]
    }
  }
}
```

## Available Tools

### `list_categories`
Lists all example categories with descriptions and counts.

### `list_examples`
Lists examples, optionally filtered by category.

**Parameters:**
- `category` (optional): Category ID to filter (e.g., "signal", "linked-signal", "resource-api")

### `get_example`
Gets full code and details for a specific example.

**Parameters:**
- `example_id` (required): Example ID (e.g., "signal-example1", "advanced-example9")

### `search_examples`
Searches examples by keyword in title or description.

**Parameters:**
- `query` (required): Search query

### `get_api_reference`
Gets API reference for Angular Signals APIs.

**Parameters:**
- `api` (optional): API name (e.g., "signal", "computed", "effect", "linkedSignal")

## Example Categories

| Category | Examples | Description |
|----------|----------|-------------|
| `signal` | 16 | Core signals: signal(), computed(), effect(), set(), update() |
| `linked-signal` | 9 | linkedSignal() for computed with manual override |
| `resource-api` | 9 | resource(), rxResource(), httpResource() |
| `defer-block` | 11 | @defer with triggers: @idle, @viewport, @interaction, @timer |
| `control-flow` | 3 | @if, @for, @switch blocks with signals |
| `signal-form` | 7 | Signal-based forms with form() and Field |
| `advanced` | 13 | HTTP caching, undo/redo, modals, custom controls |

## Development

```bash
# Watch mode
npm run dev

# Build
npm run build

# Run directly
npm start
```

## License

MIT
