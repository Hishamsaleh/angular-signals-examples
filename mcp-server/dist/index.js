#!/usr/bin/env node
/**
 * Angular Signals Examples MCP Server
 *
 * This MCP server exposes Angular Signals examples as tools that can be used
 * by AI assistants to learn about and demonstrate Angular Signals patterns.
 */
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { CATEGORIES, EXAMPLES } from './examples-data.js';
// Resolve the project root (parent of mcp-server)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../..');
// Paths to look for example code
const ASSETS_PATH = path.join(PROJECT_ROOT, 'src/assets/examples');
const APP_PATH = path.join(PROJECT_ROOT, 'src/app/examples');
/**
 * Read file content from either assets (markdown) or app directory
 */
function readExampleFile(examplePath, fileName) {
    // Try markdown version in assets first
    const mdPath = path.join(ASSETS_PATH, examplePath, `${fileName}.md`);
    if (fs.existsSync(mdPath)) {
        const content = fs.readFileSync(mdPath, 'utf-8');
        // Remove markdown code fence if present
        return content.replace(/^```\w*\n?/, '').replace(/\n?```$/, '');
    }
    // Try direct file in assets
    const assetsFilePath = path.join(ASSETS_PATH, examplePath, fileName);
    if (fs.existsSync(assetsFilePath)) {
        return fs.readFileSync(assetsFilePath, 'utf-8');
    }
    // Try app directory
    const appFilePath = path.join(APP_PATH, examplePath, fileName);
    if (fs.existsSync(appFilePath)) {
        return fs.readFileSync(appFilePath, 'utf-8');
    }
    return null;
}
/**
 * Get all files for an example
 */
function getExampleFiles(example) {
    const files = {};
    for (const file of example.files) {
        const content = readExampleFile(file.path, file.name);
        if (content) {
            files[file.name] = content;
        }
    }
    return files;
}
// Create the MCP server
const server = new Server({
    name: 'angular-signals-examples',
    version: '1.0.0',
}, {
    capabilities: {
        tools: {},
        resources: {},
    },
});
// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: 'list_categories',
                description: 'List all Angular Signals example categories with their descriptions and example counts',
                inputSchema: {
                    type: 'object',
                    properties: {},
                    required: [],
                },
            },
            {
                name: 'list_examples',
                description: 'List all examples in a specific category or all examples if no category is specified',
                inputSchema: {
                    type: 'object',
                    properties: {
                        category: {
                            type: 'string',
                            description: 'Category ID to filter examples (e.g., "signal", "linked-signal", "resource-api", "defer-block", "control-flow", "signal-form", "advanced"). Leave empty to list all examples.',
                        },
                    },
                    required: [],
                },
            },
            {
                name: 'get_example',
                description: 'Get the full code and details for a specific Angular Signals example',
                inputSchema: {
                    type: 'object',
                    properties: {
                        example_id: {
                            type: 'string',
                            description: 'The example ID (e.g., "signal-example1", "linked-signal-example3", "advanced-example9")',
                        },
                    },
                    required: ['example_id'],
                },
            },
            {
                name: 'search_examples',
                description: 'Search examples by keyword in title or description',
                inputSchema: {
                    type: 'object',
                    properties: {
                        query: {
                            type: 'string',
                            description: 'Search query to find examples (searches in title and description)',
                        },
                    },
                    required: ['query'],
                },
            },
            {
                name: 'get_api_reference',
                description: 'Get a quick reference for Angular Signals APIs demonstrated in the examples',
                inputSchema: {
                    type: 'object',
                    properties: {
                        api: {
                            type: 'string',
                            description: 'API name to get reference for (e.g., "signal", "computed", "effect", "linkedSignal", "resource", "rxResource", "httpResource", "toSignal", "model", "untracked", "asReadonly")',
                        },
                    },
                    required: [],
                },
            },
        ],
    };
});
// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    switch (name) {
        case 'list_categories': {
            const categoryList = CATEGORIES.map((cat) => ({
                id: cat.id,
                name: cat.name,
                description: cat.description,
                exampleCount: cat.exampleCount,
            }));
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            totalCategories: CATEGORIES.length,
                            totalExamples: EXAMPLES.length,
                            categories: categoryList,
                        }, null, 2),
                    },
                ],
            };
        }
        case 'list_examples': {
            const category = args?.category;
            let filteredExamples = EXAMPLES;
            if (category) {
                filteredExamples = EXAMPLES.filter((ex) => ex.category === category);
                if (filteredExamples.length === 0) {
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `No examples found for category "${category}". Available categories: ${CATEGORIES.map((c) => c.id).join(', ')}`,
                            },
                        ],
                    };
                }
            }
            const exampleList = filteredExamples.map((ex) => ({
                id: ex.id,
                title: ex.title,
                description: ex.description,
                category: ex.category,
                fileCount: ex.files.length,
            }));
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            category: category || 'all',
                            count: exampleList.length,
                            examples: exampleList,
                        }, null, 2),
                    },
                ],
            };
        }
        case 'get_example': {
            const exampleId = args.example_id;
            const example = EXAMPLES.find((ex) => ex.id === exampleId);
            if (!example) {
                return {
                    content: [
                        {
                            type: 'text',
                            text: `Example "${exampleId}" not found. Use list_examples to see available examples.`,
                        },
                    ],
                };
            }
            const files = getExampleFiles(example);
            const categoryInfo = CATEGORIES.find((c) => c.id === example.category);
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            id: example.id,
                            title: example.title,
                            description: example.description,
                            category: {
                                id: example.category,
                                name: categoryInfo?.name || example.category,
                            },
                            files: Object.entries(files).map(([name, content]) => ({
                                name,
                                content,
                            })),
                        }, null, 2),
                    },
                ],
            };
        }
        case 'search_examples': {
            const query = args.query.toLowerCase();
            const results = EXAMPLES.filter((ex) => ex.title.toLowerCase().includes(query) ||
                ex.description.toLowerCase().includes(query));
            if (results.length === 0) {
                return {
                    content: [
                        {
                            type: 'text',
                            text: `No examples found matching "${query}". Try different keywords.`,
                        },
                    ],
                };
            }
            const searchResults = results.map((ex) => ({
                id: ex.id,
                title: ex.title,
                description: ex.description,
                category: ex.category,
            }));
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            query,
                            count: searchResults.length,
                            results: searchResults,
                        }, null, 2),
                    },
                ],
            };
        }
        case 'get_api_reference': {
            const apiName = args?.api?.toLowerCase();
            const apiReference = {
                signal: {
                    signature: 'signal<T>(initialValue: T): WritableSignal<T>',
                    description: 'Creates a writable signal with an initial value. Use .set() to replace the value, .update() to derive new value from current.',
                    example: `const count = signal(0);
count.set(5);          // Set to 5
count.update(v => v + 1);  // Increment`,
                    relatedExamples: ['signal-example1', 'signal-example2', 'signal-example3'],
                },
                computed: {
                    signature: 'computed<T>(computation: () => T): Signal<T>',
                    description: 'Creates a read-only signal derived from other signals. Automatically updates when dependencies change.',
                    example: `const count = signal(10);
const doubled = computed(() => count() * 2);`,
                    relatedExamples: ['signal-example4', 'signal-example9'],
                },
                effect: {
                    signature: 'effect(effectFn: () => void): EffectRef',
                    description: 'Registers a side effect that runs when any signal it reads changes. Perfect for logging, API calls, or DOM updates.',
                    example: `effect(() => {
  console.log('Count changed:', count());
});`,
                    relatedExamples: ['signal-example8'],
                },
                linkedsignal: {
                    signature: 'linkedSignal<T>({ source, computation }): WritableSignal<T>',
                    description: 'Creates a computed signal that can be manually overridden. Resets to computed value when source changes.',
                    example: `const quantity = linkedSignal({
  source: selectedCourse,
  computation: course => course.defaultQty
});`,
                    relatedExamples: ['linked-signal-example1', 'linked-signal-example4', 'linked-signal-example5'],
                },
                resource: {
                    signature: 'resource<T>({ request, loader }): ResourceRef<T>',
                    description: 'Creates a resource for async data fetching with automatic loading states and error handling.',
                    example: `const userResource = resource({
  request: () => userId(),
  loader: ({request}) => fetch(\`/api/users/\${request}\`)
});`,
                    relatedExamples: ['resource-example1', 'resource-example4', 'resource-example7'],
                },
                rxresource: {
                    signature: 'rxResource<T>({ request, loader }): ResourceRef<T>',
                    description: 'Like resource() but the loader returns an Observable instead of a Promise.',
                    example: `const dataResource = rxResource({
  request: () => params(),
  loader: ({request}) => http.get(\`/api/data\`, { params: request })
});`,
                    relatedExamples: ['resource-example2', 'resource-example5', 'resource-example8'],
                },
                httpresource: {
                    signature: 'httpResource<T>(url: string | () => string): HttpResourceRef<T>',
                    description: 'Simplified resource for HTTP GET requests. Built-in HttpClient integration.',
                    example: `const todosResource = httpResource<Todo[]>('/api/todos');`,
                    relatedExamples: ['resource-example3', 'resource-example6', 'resource-example9'],
                },
                tosignal: {
                    signature: 'toSignal<T>(source: Observable<T>, options?): Signal<T>',
                    description: 'Converts an RxJS Observable to a Signal. The signal updates whenever the Observable emits.',
                    example: `const time$ = interval(1000);
const time = toSignal(time$, { initialValue: 0 });`,
                    relatedExamples: ['signal-example7'],
                },
                model: {
                    signature: 'model<T>(initialValue?: T): ModelSignal<T>',
                    description: 'Creates a two-way bindable signal for component inputs/outputs.',
                    example: `// In component
name = model<string>('');
// In template
<input [(ngModel)]="name">`,
                    relatedExamples: ['signal-example6'],
                },
                untracked: {
                    signature: 'untracked<T>(fn: () => T): T',
                    description: 'Reads signal values without creating a dependency. Useful for optimization.',
                    example: `effect(() => {
  const id = userId();  // tracked
  const name = untracked(() => userName());  // not tracked
});`,
                    relatedExamples: ['signal-example12'],
                },
                asreadonly: {
                    signature: 'signal.asReadonly(): Signal<T>',
                    description: 'Returns a read-only view of a writable signal. Prevents external modification.',
                    example: `private _count = signal(0);
readonly count = this._count.asReadonly();`,
                    relatedExamples: ['signal-example16'],
                },
            };
            if (apiName && apiReference[apiName]) {
                const ref = apiReference[apiName];
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify({
                                api: apiName,
                                ...ref,
                            }, null, 2),
                        },
                    ],
                };
            }
            // Return all APIs summary
            const allApis = Object.entries(apiReference).map(([name, info]) => ({
                api: name,
                signature: info.signature,
                description: info.description,
            }));
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            message: apiName ? `API "${apiName}" not found` : 'Available Angular Signals APIs',
                            apis: allApis,
                        }, null, 2),
                    },
                ],
            };
        }
        default:
            return {
                content: [
                    {
                        type: 'text',
                        text: `Unknown tool: ${name}`,
                    },
                ],
            };
    }
});
// List resources (examples as resources)
server.setRequestHandler(ListResourcesRequestSchema, async () => {
    const resources = EXAMPLES.map((ex) => ({
        uri: `angular-signals://examples/${ex.id}`,
        name: ex.title,
        description: ex.description,
        mimeType: 'application/json',
    }));
    return { resources };
});
// Read resource
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
    const uri = request.params.uri;
    const match = uri.match(/^angular-signals:\/\/examples\/(.+)$/);
    if (!match) {
        throw new Error(`Invalid resource URI: ${uri}`);
    }
    const exampleId = match[1];
    const example = EXAMPLES.find((ex) => ex.id === exampleId);
    if (!example) {
        throw new Error(`Example not found: ${exampleId}`);
    }
    const files = getExampleFiles(example);
    const categoryInfo = CATEGORIES.find((c) => c.id === example.category);
    return {
        contents: [
            {
                uri,
                mimeType: 'application/json',
                text: JSON.stringify({
                    id: example.id,
                    title: example.title,
                    description: example.description,
                    category: {
                        id: example.category,
                        name: categoryInfo?.name || example.category,
                    },
                    files: Object.entries(files).map(([name, content]) => ({
                        name,
                        content,
                    })),
                }, null, 2),
            },
        ],
    };
});
// Start the server
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('Angular Signals Examples MCP Server running on stdio');
}
main().catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map