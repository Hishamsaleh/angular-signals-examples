/**
 * Angular Signals Examples - Data Types and Metadata
 */
export interface Example {
    id: string;
    title: string;
    description: string;
    category: string;
    files: ExampleFile[];
}
export interface ExampleFile {
    name: string;
    path: string;
    type: 'typescript' | 'html' | 'scss' | 'spec' | 'markdown';
}
export interface Category {
    id: string;
    name: string;
    description: string;
    exampleCount: number;
}
export declare const CATEGORIES: Category[];
export declare const EXAMPLES: Example[];
//# sourceMappingURL=examples-data.d.ts.map