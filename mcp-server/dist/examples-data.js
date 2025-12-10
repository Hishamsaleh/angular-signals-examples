/**
 * Angular Signals Examples - Data Types and Metadata
 */
export const CATEGORIES = [
    {
        id: 'signal',
        name: 'Signals',
        description: 'Core signal fundamentals including signal(), computed(), effect(), set(), update(), and basic reactive patterns',
        exampleCount: 16
    },
    {
        id: 'linked-signal',
        name: 'Linked Signals',
        description: 'Advanced reactive state management with linkedSignal() for computed signals with manual override capability',
        exampleCount: 9
    },
    {
        id: 'resource-api',
        name: 'Resource API',
        description: 'Data fetching with resource(), rxResource(), and httpResource() for async resource management',
        exampleCount: 9
    },
    {
        id: 'defer-block',
        name: 'Defer Blocks',
        description: 'Lazy loading and performance optimization with @defer, triggers like @idle, @viewport, @interaction, @timer, @hover',
        exampleCount: 11
    },
    {
        id: 'control-flow',
        name: 'Control Flow',
        description: 'Angular 17+ control flow syntax with @if, @for, @switch blocks combined with signals',
        exampleCount: 3
    },
    {
        id: 'signal-form',
        name: 'Signal Forms',
        description: 'Reactive forms using Angular signals-based form API with form(), Field, validation, and custom controls',
        exampleCount: 7
    },
    {
        id: 'advanced',
        name: 'Advanced',
        description: 'Real-world patterns: HTTP caching, undo/redo, collaborative lists, modals, custom controls, performance tracking',
        exampleCount: 13
    }
];
export const EXAMPLES = [
    // ============ SIGNAL EXAMPLES ============
    {
        id: 'signal-example1',
        title: 'Basic Counter',
        description: 'Learn fundamental signal operations with a simple increment/decrement counter. Perfect introduction to reactive state management using signal(), update(), and set().',
        category: 'signal',
        files: [
            { name: 'signal-example1.component.ts', path: 'signal/signal-example1', type: 'typescript' },
            { name: 'signal-example1.component.html', path: 'signal/signal-example1', type: 'html' },
            { name: 'signal-example1.component.scss', path: 'signal/signal-example1', type: 'scss' }
        ]
    },
    {
        id: 'signal-example2',
        title: 'Auto-Increment Timer',
        description: 'Discover automatic signal updates with interval-based counter. Demonstrates reactive programming with time-based state changes using setInterval.',
        category: 'signal',
        files: [
            { name: 'signal-example2.component.ts', path: 'signal/signal-example2', type: 'typescript' },
            { name: 'signal-example2.component.html', path: 'signal/signal-example2', type: 'html' },
            { name: 'signal-example2.component.scss', path: 'signal/signal-example2', type: 'scss' }
        ]
    },
    {
        id: 'signal-example3',
        title: 'Dynamic Name Input',
        description: 'Master real-time form binding with signals. Update user names instantly as you type, showcasing reactive form controls with set().',
        category: 'signal',
        files: [
            { name: 'signal-example3.component.ts', path: 'signal/signal-example3', type: 'typescript' },
            { name: 'signal-example3.component.html', path: 'signal/signal-example3', type: 'html' },
            { name: 'signal-example3.component.scss', path: 'signal/signal-example3', type: 'scss' }
        ]
    },
    {
        id: 'signal-example4',
        title: 'Computed Signals',
        description: 'Explore derived state with computed signals. Automatically calculate values based on other signals for powerful reactive patterns using computed().',
        category: 'signal',
        files: [
            { name: 'signal-example4.component.ts', path: 'signal/signal-example4', type: 'typescript' },
            { name: 'signal-example4.component.html', path: 'signal/signal-example4', type: 'html' },
            { name: 'signal-example4.component.scss', path: 'signal/signal-example4', type: 'scss' }
        ]
    },
    {
        id: 'signal-example5',
        title: 'Todo List Manager',
        description: 'Build a complete todo application with signals. Add, edit, delete, and track completion status with reactive state management using update() for array mutations.',
        category: 'signal',
        files: [
            { name: 'signal-example5.component.ts', path: 'signal/signal-example5', type: 'typescript' },
            { name: 'signal-example5.component.html', path: 'signal/signal-example5', type: 'html' },
            { name: 'signal-example5.component.scss', path: 'signal/signal-example5', type: 'scss' }
        ]
    },
    {
        id: 'signal-example6',
        title: 'Two-Way Data Binding',
        description: 'Implement seamless two-way binding with model() function. Connect form inputs to reactive state for modern Angular development.',
        category: 'signal',
        files: [
            { name: 'signal-example6.component.ts', path: 'signal/signal-example6', type: 'typescript' },
            { name: 'signal-example6.component.html', path: 'signal/signal-example6', type: 'html' },
            { name: 'signal-example6.component.scss', path: 'signal/signal-example6', type: 'scss' }
        ]
    },
    {
        id: 'signal-example7',
        title: 'Observable to Signal',
        description: 'Convert RxJS observables to signals effortlessly using toSignal(). Bridge traditional reactive programming with modern signal-based architecture.',
        category: 'signal',
        files: [
            { name: 'signal-example7.component.ts', path: 'signal/signal-example7', type: 'typescript' },
            { name: 'signal-example7.component.html', path: 'signal/signal-example7', type: 'html' },
            { name: 'signal-example7.component.scss', path: 'signal/signal-example7', type: 'scss' }
        ]
    },
    {
        id: 'signal-example8',
        title: 'Side Effects & Lifecycle',
        description: 'Handle side effects with effect(). Learn to trigger actions when signal values change, perfect for logging and API calls.',
        category: 'signal',
        files: [
            { name: 'signal-example8.component.ts', path: 'signal/signal-example8', type: 'typescript' },
            { name: 'signal-example8.component.html', path: 'signal/signal-example8', type: 'html' },
            { name: 'signal-example8.component.scss', path: 'signal/signal-example8', type: 'scss' }
        ]
    },
    {
        id: 'signal-example9',
        title: 'VAT Calculator',
        description: 'Create a sophisticated tax calculator with signals. Real-time calculations with multiple tax rates and dynamic pricing logic.',
        category: 'signal',
        files: [
            { name: 'signal-example9.component.ts', path: 'signal/signal-example9', type: 'typescript' },
            { name: 'signal-example9.component.html', path: 'signal/signal-example9', type: 'html' },
            { name: 'signal-example9.component.scss', path: 'signal/signal-example9', type: 'scss' }
        ]
    },
    {
        id: 'signal-example10',
        title: 'Product Search Engine',
        description: 'Build a powerful product search with filtering and pagination. Combine signals for instant search results and advanced filtering options.',
        category: 'signal',
        files: [
            { name: 'signal-example10.component.ts', path: 'signal/signal-example10', type: 'typescript' },
            { name: 'signal-example10.component.html', path: 'signal/signal-example10', type: 'html' },
            { name: 'signal-example10.component.scss', path: 'signal/signal-example10', type: 'scss' }
        ]
    },
    {
        id: 'signal-example11',
        title: 'Signal Input Properties',
        description: 'Master component communication with signal inputs using input(). Pass reactive data between parent and child components efficiently.',
        category: 'signal',
        files: [
            { name: 'signal-example11.component.ts', path: 'signal/signal-example11', type: 'typescript' },
            { name: 'signal-example11.component.html', path: 'signal/signal-example11', type: 'html' },
            { name: 'input-signal-title.component.ts', path: 'signal/signal-example11', type: 'typescript' }
        ]
    },
    {
        id: 'signal-example12',
        title: 'Untracked Signals',
        description: 'Learn advanced optimization with untracked(). Prevent unnecessary reactivity while maintaining performance and control.',
        category: 'signal',
        files: [
            { name: 'signal-example12.component.ts', path: 'signal/signal-example12', type: 'typescript' },
            { name: 'signal-example12.component.html', path: 'signal/signal-example12', type: 'html' }
        ]
    },
    {
        id: 'signal-example13',
        title: 'Shopping Cart System',
        description: 'Develop a complete e-commerce cart with signals. Manage products, quantities, and real-time total calculations seamlessly.',
        category: 'signal',
        files: [
            { name: 'signal-example13.component.ts', path: 'signal/signal-example13', type: 'typescript' },
            { name: 'signal-example13.component.html', path: 'signal/signal-example13', type: 'html' }
        ]
    },
    {
        id: 'signal-example14',
        title: 'Virtual Scroll Performance',
        description: 'Optimize large datasets with virtual scrolling (CDK) and signals. Handle thousands of items efficiently with reactive state management.',
        category: 'signal',
        files: [
            { name: 'signal-example14.component.ts', path: 'signal/signal-example14', type: 'typescript' },
            { name: 'signal-example14.component.html', path: 'signal/signal-example14', type: 'html' }
        ]
    },
    {
        id: 'signal-example15',
        title: 'Loading Spinner Control',
        description: 'Implement elegant loading states with signals. Show and hide loading indicators based on reactive application state.',
        category: 'signal',
        files: [
            { name: 'signal-example15.component.ts', path: 'signal/signal-example15', type: 'typescript' },
            { name: 'signal-example15.component.html', path: 'signal/signal-example15', type: 'html' }
        ]
    },
    {
        id: 'signal-example16',
        title: 'Read-Only Signal Protection',
        description: 'Secure your signals with read-only patterns using asReadonly(). Prevent unauthorized modifications while sharing state.',
        category: 'signal',
        files: [
            { name: 'signal-example16.component.ts', path: 'signal/signal-example16', type: 'typescript' },
            { name: 'signal-example16.component.html', path: 'signal/signal-example16', type: 'html' }
        ]
    },
    // ============ LINKED SIGNAL EXAMPLES ============
    {
        id: 'linked-signal-example1',
        title: 'Smart Course Quantity',
        description: 'Master linkedSignal fundamentals with intelligent course quantity management. Automatic source tracking with seamless reactive updates.',
        category: 'linked-signal',
        files: [
            { name: 'example1.component.ts', path: 'linked-signal/example1', type: 'typescript' },
            { name: 'example1.component.html', path: 'linked-signal/example1', type: 'html' },
            { name: 'example1.component.scss', path: 'linked-signal/example1', type: 'scss' }
        ]
    },
    {
        id: 'linked-signal-example2',
        title: 'Dynamic Tax Calculator',
        description: 'Build a sophisticated real-time tax computation system. Simplified linkedSignal syntax with immediate price calculations and tax adjustments.',
        category: 'linked-signal',
        files: [
            { name: 'example2.component.ts', path: 'linked-signal/example2', type: 'typescript' },
            { name: 'example2.component.html', path: 'linked-signal/example2', type: 'html' },
            { name: 'example2.component.scss', path: 'linked-signal/example2', type: 'scss' }
        ]
    },
    {
        id: 'linked-signal-example3',
        title: 'Advanced Pricing Engine',
        description: 'Create complex multi-factor business logic with professional-grade pricing. Tuple sources, manual overrides, and enterprise-level calculations.',
        category: 'linked-signal',
        files: [
            { name: 'example3.component.ts', path: 'linked-signal/example3', type: 'typescript' },
            { name: 'example3.component.html', path: 'linked-signal/example3', type: 'html' },
            { name: 'example3.component.scss', path: 'linked-signal/example3', type: 'scss' }
        ]
    },
    {
        id: 'linked-signal-example4',
        title: 'Unit Converter (Celsius ↔ Fahrenheit)',
        description: 'A two-way unit converter using linkedSignal for Celsius and Fahrenheit. Demonstrates real-world two-way data binding with linkedSignal.update().',
        category: 'linked-signal',
        files: [
            { name: 'example4.component.ts', path: 'linked-signal/example4', type: 'typescript' },
            { name: 'example4.component.html', path: 'linked-signal/example4', type: 'html' },
            { name: 'example4.component.scss', path: 'linked-signal/example4', type: 'scss' }
        ]
    },
    {
        id: 'linked-signal-example5',
        title: 'E-commerce Product Filters with Auto-Reset Pagination',
        description: 'Showcase product filtering with category and price, and auto-reset pagination using linkedSignal. Page resets to 1 on filter change, but allows manual navigation.',
        category: 'linked-signal',
        files: [
            { name: 'example5.component.ts', path: 'linked-signal/example5', type: 'typescript' },
            { name: 'example5.component.html', path: 'linked-signal/example5', type: 'html' },
            { name: 'example5.component.scss', path: 'linked-signal/example5', type: 'scss' }
        ]
    },
    {
        id: 'linked-signal-example6',
        title: 'Form Defaults That Depend on Another Field',
        description: 'When a user selects a country, the default currency updates automatically. The user can override the currency, but if the country changes again, the currency resets to the new default.',
        category: 'linked-signal',
        files: [
            { name: 'example6.component.ts', path: 'linked-signal/example6', type: 'typescript' },
            { name: 'example6.component.html', path: 'linked-signal/example6', type: 'html' },
            { name: 'example6.component.scss', path: 'linked-signal/example6', type: 'scss' }
        ]
    },
    {
        id: 'linked-signal-example7',
        title: 'Dashboard with Date Range Auto-Reset',
        description: 'Pick a data source (e.g., "Last Month", "This Quarter", "This Year"). The dashboard defaults the date range to match the data source. You can override the date range, but if the data source changes, the date range resets.',
        category: 'linked-signal',
        files: [
            { name: 'example7.component.ts', path: 'linked-signal/example7', type: 'typescript' },
            { name: 'example7.component.html', path: 'linked-signal/example7', type: 'html' },
            { name: 'example7.component.scss', path: 'linked-signal/example7', type: 'scss' }
        ]
    },
    {
        id: 'linked-signal-example8',
        title: 'Quiz App with Auto-Reset Current Question',
        description: 'Select a quiz topic. The first question of that topic is shown by default. Navigate to next/previous question. If the topic changes, the current question resets to the first question of the new topic.',
        category: 'linked-signal',
        files: [
            { name: 'example8.component.ts', path: 'linked-signal/example8', type: 'typescript' },
            { name: 'example8.component.html', path: 'linked-signal/example8', type: 'html' },
            { name: 'example8.component.scss', path: 'linked-signal/example8', type: 'scss' }
        ]
    },
    {
        id: 'linked-signal-example9',
        title: 'Shopping Cart – Auto-Select Last Used Address',
        description: 'Checkout preselects the last used address. If deleted, falls back to the first available. User can manually switch addresses. Demonstrates linkedSignal memory with fallback.',
        category: 'linked-signal',
        files: [
            { name: 'example9.component.ts', path: 'linked-signal/example9', type: 'typescript' },
            { name: 'example9.component.html', path: 'linked-signal/example9', type: 'html' },
            { name: 'example9.component.scss', path: 'linked-signal/example9', type: 'scss' }
        ]
    },
    // ============ RESOURCE API EXAMPLES ============
    {
        id: 'resource-example1',
        title: 'Basic Resource Creation',
        description: 'Learn fundamental resource() patterns for reactive data management. Create your first resource with automatic loading states and error handling.',
        category: 'resource-api',
        files: [
            { name: 'example1.component.ts', path: 'resource-api/example1', type: 'typescript' },
            { name: 'example1.component.html', path: 'resource-api/example1', type: 'html' },
            { name: 'example1.component.scss', path: 'resource-api/example1', type: 'scss' }
        ]
    },
    {
        id: 'resource-example2',
        title: 'RxJS Resource Integration',
        description: 'Master rxResource() for powerful Observable-based data fetching. Combine RxJS operators with reactive resource management for advanced patterns.',
        category: 'resource-api',
        files: [
            { name: 'example2.component.ts', path: 'resource-api/example2', type: 'typescript' },
            { name: 'example2.component.html', path: 'resource-api/example2', type: 'html' },
            { name: 'example2.component.scss', path: 'resource-api/example2', type: 'scss' }
        ]
    },
    {
        id: 'resource-example3',
        title: 'Pagination with httpResource',
        description: 'Discover httpResource() with pagination functionality using dynamic parameters for fetching paginated todo data. Modern approach to data navigation.',
        category: 'resource-api',
        files: [
            { name: 'example3.component.ts', path: 'resource-api/example3', type: 'typescript' },
            { name: 'example3.component.html', path: 'resource-api/example3', type: 'html' },
            { name: 'example3.component.scss', path: 'resource-api/example3', type: 'scss' }
        ]
    },
    {
        id: 'resource-example4',
        title: 'GitHub User Data with resource()',
        description: 'Fetch random GitHub user profiles using the resource API with real-time data. Demonstrates GitHub API integration with profile interactions and data display.',
        category: 'resource-api',
        files: [
            { name: 'example4.component.ts', path: 'resource-api/example4', type: 'typescript' },
            { name: 'example4.component.html', path: 'resource-api/example4', type: 'html' },
            { name: 'example4.component.scss', path: 'resource-api/example4', type: 'scss' }
        ]
    },
    {
        id: 'resource-example5',
        title: 'rxResource with GitHub Repositories',
        description: 'Use rxResource to fetch GitHub repository data with observables and display them in an interactive grid layout. Real-world API integration with reactive patterns.',
        category: 'resource-api',
        files: [
            { name: 'example5.component.ts', path: 'resource-api/example5', type: 'typescript' },
            { name: 'example5.component.html', path: 'resource-api/example5', type: 'html' },
            { name: 'example5.component.scss', path: 'resource-api/example5', type: 'scss' }
        ]
    },
    {
        id: 'resource-example6',
        title: 'httpResource with Chuck Norris API',
        description: 'Use httpResource to fetch random jokes from an external API with simple URL-based resource loading. Demonstrates clean API integration and error handling.',
        category: 'resource-api',
        files: [
            { name: 'example6.component.ts', path: 'resource-api/example6', type: 'typescript' },
            { name: 'example6.component.html', path: 'resource-api/example6', type: 'html' },
            { name: 'example6.component.scss', path: 'resource-api/example6', type: 'scss' }
        ]
    },
    {
        id: 'resource-example7',
        title: 'Real-Time Weather Resource',
        description: 'Fetches and displays real-time weather data for a selected city using a free public API. Demonstrates live resource() integration and error handling.',
        category: 'resource-api',
        files: [
            { name: 'example7.component.ts', path: 'resource-api/example7', type: 'typescript' },
            { name: 'example7.component.html', path: 'resource-api/example7', type: 'html' },
            { name: 'example7.component.scss', path: 'resource-api/example7', type: 'scss' }
        ]
    },
    {
        id: 'resource-example8',
        title: 'Country Info with rxResource',
        description: 'Fetch and display live country information (name, capital, region, population, flag) using rxResource and the REST Countries API.',
        category: 'resource-api',
        files: [
            { name: 'example8.component.ts', path: 'resource-api/example8', type: 'typescript' },
            { name: 'example8.component.html', path: 'resource-api/example8', type: 'html' },
            { name: 'example8.component.scss', path: 'resource-api/example8', type: 'scss' }
        ]
    },
    {
        id: 'resource-example9',
        title: 'Country Info with httpResource',
        description: 'Fetch and display live country information using httpResource and the REST Countries API. Select a country to view its details in real time.',
        category: 'resource-api',
        files: [
            { name: 'example9.component.ts', path: 'resource-api/example9', type: 'typescript' },
            { name: 'example9.component.html', path: 'resource-api/example9', type: 'html' },
            { name: 'example9.component.scss', path: 'resource-api/example9', type: 'scss' }
        ]
    },
    // ============ DEFER BLOCK EXAMPLES ============
    {
        id: 'defer-example1',
        title: 'Idle-Based Loading',
        description: 'Master performance optimization with @defer on idle trigger. Load content efficiently when the browser becomes idle for smoother user experiences.',
        category: 'defer-block',
        files: [
            { name: 'defer-example1.component.ts', path: 'defer-block/defer-example1', type: 'typescript' },
            { name: 'defer-example1.component.html', path: 'defer-block/defer-example1', type: 'html' },
            { name: 'defer-example1.component.scss', path: 'defer-block/defer-example1', type: 'scss' }
        ]
    },
    {
        id: 'defer-example2',
        title: 'Interactive Triggers',
        description: 'Implement user-driven content loading with @defer on interaction. Enhance engagement by loading content only when users actively interact with elements.',
        category: 'defer-block',
        files: [
            { name: 'defer-example2.component.ts', path: 'defer-block/defer-example2', type: 'typescript' },
            { name: 'defer-example2.component.html', path: 'defer-block/defer-example2', type: 'html' },
            { name: 'defer-example2.component.scss', path: 'defer-block/defer-example2', type: 'scss' }
        ]
    },
    {
        id: 'defer-example3',
        title: 'Viewport Detection',
        description: 'Optimize loading with @defer on viewport trigger. Automatically load content as it enters the user\'s view for progressive content delivery.',
        category: 'defer-block',
        files: [
            { name: 'defer-example3.component.ts', path: 'defer-block/defer-example3', type: 'typescript' },
            { name: 'defer-example3.component.html', path: 'defer-block/defer-example3', type: 'html' },
            { name: 'defer-example3.component.scss', path: 'defer-block/defer-example3', type: 'scss' }
        ]
    },
    {
        id: 'defer-example4',
        title: 'Timer-Based Loading',
        description: 'Control content timing with @defer on timer(time). Schedule content loading at specific intervals for strategic user engagement.',
        category: 'defer-block',
        files: [
            { name: 'defer-example4.component.ts', path: 'defer-block/defer-example4', type: 'typescript' },
            { name: 'defer-example4.component.html', path: 'defer-block/defer-example4', type: 'html' },
            { name: 'defer-example4.component.scss', path: 'defer-block/defer-example4', type: 'scss' }
        ]
    },
    {
        id: 'defer-example5',
        title: 'Advanced Defer Patterns',
        description: 'Explore sophisticated defer strategies with multiple triggers, conditions, and comprehensive error handling for enterprise-grade applications.',
        category: 'defer-block',
        files: [
            { name: 'defer-example5.component.ts', path: 'defer-block/defer-example5', type: 'typescript' },
            { name: 'defer-example5.component.html', path: 'defer-block/defer-example5', type: 'html' },
            { name: 'defer-example5.component.scss', path: 'defer-block/defer-example5', type: 'scss' }
        ]
    },
    {
        id: 'defer-example6',
        title: 'Hover-Triggered Loading',
        description: 'Create intuitive hover-based content loading with @defer on hover. Perfect for tooltips, previews, and progressive disclosure patterns.',
        category: 'defer-block',
        files: [
            { name: 'defer-example6.component.ts', path: 'defer-block/defer-example6', type: 'typescript' },
            { name: 'defer-example6.component.html', path: 'defer-block/defer-example6', type: 'html' },
            { name: 'defer-example6.component.scss', path: 'defer-block/defer-example6', type: 'scss' }
        ]
    },
    {
        id: 'defer-example7',
        title: 'Immediate Loading Strategy',
        description: 'Understand @defer on immediate trigger for strategic content prioritization. Load critical content right after essential elements render.',
        category: 'defer-block',
        files: [
            { name: 'defer-example7.component.ts', path: 'defer-block/defer-example7', type: 'typescript' },
            { name: 'defer-example7.component.html', path: 'defer-block/defer-example7', type: 'html' },
            { name: 'defer-example7.component.scss', path: 'defer-block/defer-example7', type: 'scss' }
        ]
    },
    {
        id: 'defer-example8',
        title: 'Multi-Trigger & Prefetch',
        description: 'Master advanced performance optimization with multiple triggers and intelligent prefetching strategies for lightning-fast user experiences.',
        category: 'defer-block',
        files: [
            { name: 'defer-example8.component.ts', path: 'defer-block/defer-example8', type: 'typescript' },
            { name: 'defer-example8.component.html', path: 'defer-block/defer-example8', type: 'html' },
            { name: 'defer-example8.component.scss', path: 'defer-block/defer-example8', type: 'scss' }
        ]
    },
    {
        id: 'defer-example9',
        title: 'Error Handling & Recovery',
        description: 'Build resilient applications with @error block for robust error handling and automatic retry mechanisms. Ensure graceful degradation in all scenarios.',
        category: 'defer-block',
        files: [
            { name: 'defer-example9.component.ts', path: 'defer-block/defer-example9', type: 'typescript' },
            { name: 'defer-example9.component.html', path: 'defer-block/defer-example9', type: 'html' },
            { name: 'defer-example9.component.scss', path: 'defer-block/defer-example9', type: 'scss' }
        ]
    },
    {
        id: 'defer-example10',
        title: 'Loading State Management',
        description: 'Implement professional loading states with @loading and @placeholder blocks. Prevent UI flickering with minimum timing controls.',
        category: 'defer-block',
        files: [
            { name: 'defer-example10.component.ts', path: 'defer-block/defer-example10', type: 'typescript' },
            { name: 'defer-example10.component.html', path: 'defer-block/defer-example10', type: 'html' },
            { name: 'defer-example10.component.scss', path: 'defer-block/defer-example10', type: 'scss' }
        ]
    },
    {
        id: 'defer-example11',
        title: 'Production Dashboard Widget',
        description: 'Build a real-world dashboard component with intelligent defer loading. Enterprise-ready patterns for complex data visualization and performance.',
        category: 'defer-block',
        files: [
            { name: 'defer-example11.component.ts', path: 'defer-block/defer-example11', type: 'typescript' },
            { name: 'defer-example11.component.html', path: 'defer-block/defer-example11', type: 'html' },
            { name: 'defer-example11.component.scss', path: 'defer-block/defer-example11', type: 'scss' }
        ]
    },
    // ============ CONTROL FLOW EXAMPLES ============
    {
        id: 'control-flow-example1',
        title: '@if Block Example',
        description: 'Basic usage of @if block with signals. Learn conditional rendering using Angular 17+ control flow syntax.',
        category: 'control-flow',
        files: [
            { name: 'if-example-1.component.ts', path: 'control-flow/if-section/if-example-1', type: 'typescript' },
            { name: 'if-example-1.component.html', path: 'control-flow/if-section/if-example-1', type: 'html' },
            { name: 'if-example-1.component.scss', path: 'control-flow/if-section/if-example-1', type: 'scss' }
        ]
    },
    {
        id: 'control-flow-example2',
        title: '@for Block Example',
        description: 'Basic usage of @for block with signals. Learn list rendering using Angular 17+ control flow syntax with track.',
        category: 'control-flow',
        files: [
            { name: 'for-example-1.component.ts', path: 'control-flow/for-section/for-example-1', type: 'typescript' },
            { name: 'for-example-1.component.html', path: 'control-flow/for-section/for-example-1', type: 'html' },
            { name: 'for-example-1.component.scss', path: 'control-flow/for-section/for-example-1', type: 'scss' }
        ]
    },
    {
        id: 'control-flow-example3',
        title: '@switch Block Example',
        description: 'Basic usage of @switch block with signals. Learn switch-case logic using Angular 17+ control flow syntax.',
        category: 'control-flow',
        files: [
            { name: 'switch-example-1.component.ts', path: 'control-flow/switch-section/switch-example-1', type: 'typescript' },
            { name: 'switch-example-1.component.html', path: 'control-flow/switch-section/switch-example-1', type: 'html' },
            { name: 'switch-example-1.component.scss', path: 'control-flow/switch-section/switch-example-1', type: 'scss' }
        ]
    },
    // ============ SIGNAL FORM EXAMPLES ============
    {
        id: 'signal-form-example1',
        title: 'Basic Signal Form',
        description: 'Demonstrates the use of Angular signals for managing form state with form() and Field from @angular/forms/signals.',
        category: 'signal-form',
        files: [
            { name: 'example1.component.ts', path: 'signal-form/example1', type: 'typescript' },
            { name: 'example1.component.html', path: 'signal-form/example1', type: 'html' },
            { name: 'example1.component.scss', path: 'signal-form/example1', type: 'scss' }
        ]
    },
    {
        id: 'signal-form-example2',
        title: 'Signal Form Validations',
        description: 'Showcases validation, error handling, and extensible form logic using Angular signals.',
        category: 'signal-form',
        files: [
            { name: 'example2.component.ts', path: 'signal-form/example2', type: 'typescript' },
            { name: 'example2.component.html', path: 'signal-form/example2', type: 'html' },
            { name: 'example2.component.scss', path: 'signal-form/example2', type: 'scss' }
        ]
    },
    {
        id: 'signal-form-example3',
        title: 'Signal Form Signup with Custom Validation',
        description: 'Signup form with name, email, password, confirm password fields and custom password match validation using Angular signals.',
        category: 'signal-form',
        files: [
            { name: 'example3.component.ts', path: 'signal-form/example3', type: 'typescript' },
            { name: 'example3.component.html', path: 'signal-form/example3', type: 'html' },
            { name: 'example3.component.scss', path: 'signal-form/example3', type: 'scss' }
        ]
    },
    {
        id: 'signal-form-example4',
        title: 'Signal Form with Dynamic Hobbies',
        description: 'Signup form with name, email, and dynamic hobbies fields. Features schema-based validation, instant error feedback, and interactive add/remove for hobbies.',
        category: 'signal-form',
        files: [
            { name: 'example4.component.ts', path: 'signal-form/example4', type: 'typescript' },
            { name: 'example4.component.html', path: 'signal-form/example4', type: 'html' },
            { name: 'example4.component.scss', path: 'signal-form/example4', type: 'scss' }
        ]
    },
    {
        id: 'signal-form-example5',
        title: 'Advanced Nested Signal Form',
        description: 'Deeply nested form with dynamic contacts, tags, and schema validation. Features cards, select, radio, and checkbox inputs.',
        category: 'signal-form',
        files: [
            { name: 'example5.component.ts', path: 'signal-form/example5', type: 'typescript' },
            { name: 'example5.component.html', path: 'signal-form/example5', type: 'html' },
            { name: 'example5.component.scss', path: 'signal-form/example5', type: 'scss' }
        ]
    },
    {
        id: 'signal-form-example6',
        title: 'Dynamic Projects & Tasks Signal Form',
        description: 'Dynamic array of projects, each with tasks. Demonstrates nested array management, schema-based validation, and instant error feedback.',
        category: 'signal-form',
        files: [
            { name: 'example6.component.ts', path: 'signal-form/example6', type: 'typescript' },
            { name: 'example6.component.html', path: 'signal-form/example6', type: 'html' },
            { name: 'example6.component.scss', path: 'signal-form/example6', type: 'scss' }
        ]
    },
    {
        id: 'signal-form-example7',
        title: 'Custom Form Field (Rating Component)',
        description: 'Demonstrates creating custom form field components that integrate seamlessly with signal-based forms. Features a reusable rating component with two-way binding.',
        category: 'signal-form',
        files: [
            { name: 'example7.component.ts', path: 'signal-form/example7', type: 'typescript' },
            { name: 'example7.component.html', path: 'signal-form/example7', type: 'html' },
            { name: 'example7.component.scss', path: 'signal-form/example7', type: 'scss' }
        ]
    },
    // ============ ADVANCED EXAMPLES ============
    {
        id: 'advanced-example1',
        title: 'HTTP Caching with Interceptors',
        description: 'This example demonstrates the use of HTTP interceptors for caching API responses with signal-based HTTP resource.',
        category: 'advanced',
        files: [
            { name: 'example1.component.ts', path: 'advanced/example1', type: 'typescript' },
            { name: 'example1.component.html', path: 'advanced/example1', type: 'html' },
            { name: 'example1.component.scss', path: 'advanced/example1', type: 'scss' },
            { name: 'http-cache.service.ts', path: 'advanced/example1', type: 'typescript' },
            { name: 'http-cache.interceptor.ts', path: 'advanced/example1', type: 'typescript' },
            { name: 'http-cache.model.ts', path: 'advanced/example1', type: 'typescript' }
        ]
    },
    {
        id: 'advanced-example2',
        title: 'HTTP Caching with RxJS shareReplay',
        description: 'Cache HTTP requests in a service using RxJS shareReplay for efficient data reuse combined with signals.',
        category: 'advanced',
        files: [
            { name: 'advanced-example-2.component.ts', path: 'advanced/advanced-example-2', type: 'typescript' },
            { name: 'advanced-example-2.component.html', path: 'advanced/advanced-example-2', type: 'html' },
            { name: 'advanced-example-2.component.scss', path: 'advanced/advanced-example-2', type: 'scss' },
            { name: 'advanced-example-2.service.ts', path: 'advanced/advanced-example-2', type: 'typescript' }
        ]
    },
    {
        id: 'advanced-example3',
        title: 'Real-World ng-template Use Cases',
        description: 'Explore advanced and practical uses of ng-template in Angular, including conditional rendering, template outlets, context passing, and custom structural directives.',
        category: 'advanced',
        files: [
            { name: 'advanced-example3.component.ts', path: 'advanced/example3', type: 'typescript' },
            { name: 'advanced-example3.component.html', path: 'advanced/example3', type: 'html' },
            { name: 'advanced-example3.component.scss', path: 'advanced/example3', type: 'scss' },
            { name: 'app-show-on-even.directive.ts', path: 'advanced/example3', type: 'typescript' }
        ]
    },
    {
        id: 'advanced-example4',
        title: 'Signal-based Disable Reactive Form',
        description: 'Control the disabled state of a reactive form using a signal and the disableControl directive.',
        category: 'advanced',
        files: [
            { name: 'component.md', path: 'advanced/example4', type: 'markdown' },
            { name: 'directive.md', path: 'advanced/example4', type: 'markdown' },
            { name: 'form.md', path: 'advanced/example4', type: 'markdown' }
        ]
    },
    {
        id: 'advanced-example5',
        title: 'Auto-Save Form Directive',
        description: 'A reusable directive that auto-saves Angular form data to LocalStorage and an API, with debounce, dirty/touched state handling, and saving status.',
        category: 'advanced',
        files: [
            { name: 'auto-save-form-demo.component.ts', path: 'advanced/advanced-example5', type: 'typescript' },
            { name: 'auto-save-form-demo.component.html', path: 'advanced/advanced-example5', type: 'html' },
            { name: 'auto-save-form-demo.component.scss', path: 'advanced/advanced-example5', type: 'scss' },
            { name: 'auto-save-form.directive.ts', path: 'advanced/advanced-example5', type: 'typescript' }
        ]
    },
    {
        id: 'advanced-example6',
        title: 'Directive Composition with hostDirectives',
        description: 'Showcase of Angular 17+ hostDirectives for composing Tooltip and Highlight directives in a standalone component.',
        category: 'advanced',
        files: [
            { name: 'fancy-button.component.ts', path: 'advanced/example6', type: 'typescript' },
            { name: 'fancy-button.component.html', path: 'advanced/example6', type: 'html' },
            { name: 'fancy-button.component.scss', path: 'advanced/example6', type: 'scss' },
            { name: 'tooltip.directive.ts', path: 'advanced/example6', type: 'typescript' },
            { name: 'highlight.directive.ts', path: 'advanced/example6', type: 'typescript' }
        ]
    },
    {
        id: 'advanced-example7',
        title: 'Track Angular Performance',
        description: 'This example shows how to override ApplicationRef.tick to log every global change detection run, explains why async operations like setInterval do not trigger ticks in zoneless mode.',
        category: 'advanced',
        files: [
            { name: 'example7.component.ts', path: 'advanced/example7', type: 'typescript' }
        ]
    },
    {
        id: 'advanced-example8',
        title: 'Two-way / Setter Pattern',
        description: 'Demonstrates two-way binding and setter pattern using Angular signals. Shows how to use a signal and a setter function for input fields.',
        category: 'advanced',
        files: [
            { name: 'example8.component.ts', path: 'advanced/example8', type: 'typescript' },
            { name: 'example8.component.html', path: 'advanced/example8', type: 'html' },
            { name: 'example8.component.scss', path: 'advanced/example8', type: 'scss' }
        ]
    },
    {
        id: 'advanced-example9',
        title: 'Undo/Redo State Management',
        description: 'Implement a signal-based undo/redo stack for a form, showing how to track and revert state changes using Angular signals.',
        category: 'advanced',
        files: [
            { name: 'example9.component.ts', path: 'advanced/example9', type: 'typescript' },
            { name: 'example9.component.html', path: 'advanced/example9', type: 'html' },
            { name: 'example9.component.scss', path: 'advanced/example9', type: 'scss' }
        ]
    },
    {
        id: 'advanced-example10',
        title: 'Collaborative List (Signals + Storage Event)',
        description: 'A real-time collaborative list using Angular signals and the browser storage event. Add, edit, or remove items and see changes sync instantly across tabs/windows—no backend required.',
        category: 'advanced',
        files: [
            { name: 'example10.component.ts', path: 'advanced/example10', type: 'typescript' },
            { name: 'example10.component.html', path: 'advanced/example10', type: 'html' },
            { name: 'example10.component.scss', path: 'advanced/example10', type: 'scss' },
            { name: 'example10.service.ts', path: 'advanced/example10', type: 'typescript' }
        ]
    },
    {
        id: 'advanced-example11',
        title: 'Modal Service with ViewContainerRef',
        description: 'Open a modal using a service and ViewContainerRef. Demonstrates dynamic component creation and service-driven modals.',
        category: 'advanced',
        files: [
            { name: 'example11.component.ts', path: 'advanced/example11', type: 'typescript' },
            { name: 'example11.component.html', path: 'advanced/example11', type: 'html' },
            { name: 'example11.component.scss', path: 'advanced/example11', type: 'scss' },
            { name: 'modal.service.ts', path: 'advanced/example11', type: 'typescript' },
            { name: 'modal.component.ts', path: 'advanced/example11', type: 'typescript' },
            { name: 'model-container.component.ts', path: 'advanced/example11', type: 'typescript' },
            { name: 'model.ref.ts', path: 'advanced/example11', type: 'typescript' }
        ]
    },
    {
        id: 'advanced-example12',
        title: 'On-Demand Preloading via Service & Custom Strategy',
        description: 'Preload modules only when triggered (e.g., on hover) using a service and custom PreloadingStrategy. Demonstrates bandwidth savings and modern Angular routing.',
        category: 'advanced',
        files: [
            { name: 'preload-strategy.ts', path: 'advanced/example12', type: 'typescript' },
            { name: 'preload-service.ts', path: 'advanced/example12', type: 'typescript' },
            { name: 'user-list.component.ts', path: 'advanced/example12', type: 'typescript' },
            { name: 'user-list.component.html', path: 'advanced/example12', type: 'html' }
        ]
    },
    {
        id: 'advanced-example13',
        title: 'Custom Toggle Form Control (ControlValueAccessor)',
        description: 'A fully reactive, typed, and form-friendly custom toggle control using ControlValueAccessor. Works with both reactive and template-driven forms.',
        category: 'advanced',
        files: [
            { name: 'example13.component.ts', path: 'advanced/example13', type: 'typescript' },
            { name: 'example13.component.html', path: 'advanced/example13', type: 'html' },
            { name: 'example13.component.scss', path: 'advanced/example13', type: 'scss' },
            { name: 'toggle-control.component.ts', path: 'advanced/example13', type: 'typescript' }
        ]
    }
];
//# sourceMappingURL=examples-data.js.map