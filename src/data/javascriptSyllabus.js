export const JAVASCRIPT_SYLLABUS = [
    {
        id: "js-engine",
        module: "JS Engine & Execution Context",
        levels: [
            { level: 1, title: "Execution Context & Call Stack", topics: ["Global Execution Context", "Call Stack Mechanics", "Stack Overflow"] },
            { level: 2, title: "Hoisting & The TDZ", topics: ["var vs let/const", "Temporal Dead Zone", "Function Hoisting"] },
            { level: 3, title: "Scope Chain & Closures", topics: ["Lexical Environment", "Closure pitfalls", "Module Pattern"] },
            { level: 4, title: "V8 Memory Management", topics: ["Heap implementation", "Stack frames", "Pointer compression"] },
            { level: 5, title: "Inlining & Hidden Classes", topics: ["Inline Caching", "Shape transitions", "Optimization killers"] },
            { level: 6, title: "Garbage Collection", topics: ["Scavenger (Young Gen)", "Mark-Sweep-Compact", "Write barriers"] },
            { level: 7, title: "JIT Compilation", topics: ["Ignition Interpreter", "TurboFan Compiler", "Deoptimization"] },
            { level: 8, title: "Call by Value vs Reference", topics: ["Primitive types", "Object references", "Mutation"] },
            { level: 9, title: "Strict Mode Mechanics", topics: ["'use strict'", "Silent errors to throw", "Octal literals"] }
        ]
    },
    {
        id: "js-async",
        module: "Asynchronous JS & Event Loop",
        levels: [
            { level: 1, title: "The Event Loop", topics: ["Call Stack", "Callback Queue", "Render Queue"] },
            { level: 2, title: "Promises & Thenables", topics: ["Promise States", ".then() chaining", "Promise.resolve"] },
            { level: 3, title: "Async/Await & Generators", topics: ["Syntax sugar", "Error handling", "Generator yield"] },
            { level: 4, title: "Callback Hell to Promise", topics: ["Flattening chains", "Error propagation", "Legacy APIs"] },
            { level: 5, title: "Tasks vs Microtasks", topics: ["process.nextTick", "queueMicrotask", "Macrotasks"] },
            { level: 6, title: "Parallel vs Sequential", topics: ["Promise.all", "Promise.race", "Promise.allSettled"] },
            { level: 7, title: "Task Priority & Starvation", topics: ["Loop blocking", "Chunking tasks", "responsive UI"] },
            { level: 8, title: "AbortController API", topics: ["Cancelling fetches", "Signal patterns", "Cleanup"] },
            { level: 9, title: "Custom Promisification", topics: ["Wrapping callbacks", "Node.js util.promisify", "Executors"] }
        ]
    },
    {
        id: "js-prototypes",
        module: "Prototypes & Advanced OOP",
        levels: [
            { level: 1, title: "Prototype Chain", topics: ["__proto__", "prototype property", "Object.getPrototypeOf"] },
            { level: 2, title: "The 'this' Binding", topics: ["Implicit binding", "Explicit binding", "New binding"] },
            { level: 3, title: "Call, Apply, and Bind", topics: ["Function borrowing", "Partial application", "Context loss"] },
            { level: 4, title: "Class Fields & Private", topics: ["#private", "getters/setters", "static fields"] },
            { level: 5, title: "Mixins & Composition", topics: ["Object.assign", "Composition over Inheritance", "Traits"] },
            { level: 6, title: "Object.create", topics: ["Prototypal inheritance", "null prototype", "descriptors"] },
            { level: 7, title: "Proxy & Reflect API", topics: ["Traps", "Validation", "Data binding"] },
            { level: 8, title: "Symbols & Iterators", topics: ["Symbol.iterator", "Well-known symbols", "For..of loop"] },
            { level: 9, title: "Functional vs OOP", topics: ["Factory functions", "Constructors", "Performance"] }
        ]
    },
    {
        id: "js-dom",
        module: "DOM & Browser Internals",
        levels: [
            { level: 1, title: "Critical Rendering Path", topics: ["HTML Parsing", "CSSOM", "Render Tree"] },
            { level: 2, title: "Reflow vs Repaint", topics: ["Layout thrashing", "Compositing", "Synthesizing layers"] },
            { level: 3, title: "Event Bubbling", topics: ["Capturing", "Target phase", "Delegation pattern"] },
            { level: 4, title: "Layout Thrashing", topics: ["Read/Write validation", "requestAnimationFrame", "Batching"] },
            { level: 5, title: "Virtual DOM vs Shadow DOM", topics: ["Diffing algorithms", "Encapsulation", "Slots"] },
            { level: 6, title: "Intersection Observer", topics: ["Lazy loading", "Infinite scroll", "Visibility"] },
            { level: 7, title: "Mutation Observers", topics: ["DOM changes", "Performance cost", "Use cases"] },
            { level: 8, title: "Browser Storage", topics: ["LocalStorage", "IndexedDB", "Cookies vs Tokens"] },
            { level: 9, title: "Web Components", topics: ["Custom Elements", "Attributes vs Props", "Lifecycle"] }
        ]
    },
    {
        id: "js-node",
        module: "Node.js & System Design",
        levels: [
            { level: 1, title: "Node.js Architecture", topics: ["libuv", "Single Threaded", "Non-blocking I/O"] },
            { level: 2, title: "Streams & Backpressure", topics: ["Readable", "Writable", "Pipe branching"] },
            { level: 3, title: "Buffers & Memory", topics: ["Binary data", "AllocUnsafe", "Encoding"] },
            { level: 4, title: "Cluster & Threads", topics: ["Forking", "Worker Threads", "SharedArrayBuffer"] },
            { level: 5, title: "Event Emitters", topics: ["Pub/Sub pattern", "Memory leaks", "Error events"] },
            { level: 6, title: "Middlewares", topics: ["Express/Koa chain", "Interceptors", "Context"] },
            { level: 7, title: "Error Boundaries", topics: ["UncaughtException", "UnhandledRejection", "Graceful shutdown"] },
            { level: 8, title: "Security", topics: ["Helmet", "Input validation", "Rate limiting"] },
            { level: 9, title: "Native Addons", topics: ["N-API", "C++ bindings", "Performance"] }
        ]
    },
    {
        id: "js-functional",
        module: "Advanced Functional Programming",
        levels: [
            { level: 1, title: "Pure Functions", topics: ["Side effects", "Determinism", "Referential transparency"] },
            { level: 2, title: "Currying", topics: ["Partial application", "Arity", "Ramda/Lodash"] },
            { level: 3, title: "Monads Basics", topics: ["Maybe", "Either", "Functor laws"] },
            { level: 4, title: "Memoization", topics: ["Caching results", "Recursion optimization", "Memory tradeoff"] },
            { level: 5, title: "Recursion & TCO", topics: ["Tail call optimization", "Stack safety", "Trampolines"] },
            { level: 6, title: "Higher Order Functions", topics: ["Map/Reduce/Filter", "Function as data", "Predicates"] },
            { level: 7, title: "Transducers", topics: ["Composition", "Efficiency", "Transformers"] },
            { level: 8, title: "Point-free Style", topics: ["Tacit programming", "Readability", "Composition"] },
            { level: 9, title: "Lenses", topics: ["Immutable updates", "Getters/Setters", "Deep access"] }
        ]
    }
];
