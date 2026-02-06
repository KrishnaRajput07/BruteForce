export const javascriptBank = {
    // --- MODULE 1: JS Engine & Execution Context ---
    "js-engine-level-1": [
        { id: "je-l1-1", type: "multiple-choice", question: "What is the global execution context?", options: ["The first context created by JS Engine", "A function context", "The window object", "A special object"], correctAnswer: 0 },
        { id: "je-l1-2", type: "multiple-choice", question: "Where are primitive variables stored?", options: ["Heap", "Call Stack", "Callback Queue", "Disk"], correctAnswer: 1 },
        { id: "je-l1-3", type: "multiple-choice", question: "What causes a Stack Overflow?", options: ["Too many objects", "Infinite recursion", "Slow network", "Memory leak"], correctAnswer: 1 },
        { id: "je-l1-4", type: "multiple-choice", question: "Does JS execute code synchronously or asynchronously by default?", options: ["Synchronous", "Asynchronous", "Parallel", "Random"], correctAnswer: 0 },
        { id: "je-l1-5", type: "coding", question: "Write a function that returns the global 'this'.", starterCode: "function getGlobal() {\n  return this;\n}" }
    ],
    "js-engine-level-2": [
        { id: "je-l2-1", type: "multiple-choice", question: "What is hoisting?", options: ["Moving variables to top of scope", "Downloading files", "Lifting weights", "Exporting modules"], correctAnswer: 0 },
        { id: "je-l2-2", type: "multiple-choice", question: "Which declaration is hoisted but not initialized?", options: ["var", "let", "const", "function"], correctAnswer: 0 },
        { id: "je-l2-3", type: "multiple-choice", question: "What is the TDZ (Temporal Dead Zone)?", options: ["Time before let/const declaration", "Time after script end", "Network latency area", "Zombie process"], correctAnswer: 0 },
        { id: "je-l2-4", type: "coding", question: "Demonstrate hoisting with 'var'.", starterCode: "console.log(x);\nvar x = 5;" },
        { id: "je-l2-5", type: "multiple-choice", question: "Are function expressions hoisted?", options: ["Yes", "No", "Only named ones", "Depends on strict mode"], correctAnswer: 1 }
    ],
    "js-engine-level-3": [
        { id: "je-l3-1", type: "multiple-choice", question: "What is a Closure?", options: ["Function bundled with lexical scope", "A function with no return", "A closed variable", "An async callback"], correctAnswer: 0 },
        { id: "je-l3-2", type: "multiple-choice", question: "How does the scope chain work?", options: ["Inside-out lookup", "Outside-in lookup", "Random access", "It doesn't"], correctAnswer: 0 },
        { id: "je-l3-3", type: "coding", question: "Create a closure 'counter'.", starterCode: "function createCounter() {\n    let count = 0;\n    return () => count++;\n}" },
        { id: "je-l3-4", type: "multiple-choice", question: "What determines 'this' in an arrow function?", options: ["Call site", "Lexical scope", "Strict mode", "Window"], correctAnswer: 1 },
        { id: "je-l3-5", type: "multiple-choice", question: "Can closures cause memory leaks?", options: ["Yes", "No", "Only in IE", "Only with eval"], correctAnswer: 0 }
    ],
    "js-engine-level-4": [
        { id: "je-l4-1", type: "multiple-choice", question: "Where are objects stored in V8?", options: ["Heap", "Stack", "Register", "Cache"], correctAnswer: 0 },
        { id: "je-l4-2", type: "multiple-choice", question: "What is a major downside of the Heap?", options: ["Slower allocation/access", "Small size", "Cannot store strings", "None"], correctAnswer: 0 },
        { id: "je-l4-3", type: "multiple-choice", question: "What does V8 use to optimize property access?", options: ["Hidden Classes (Shapes)", "Hash Maps", "Arrays", "Lists"], correctAnswer: 0 },
        { id: "je-l4-4", type: "coding", question: "Manually force garbage collection logic (theoretical stub).", starterCode: "// V8 gc()" },
        { id: "je-l4-5", type: "multiple-choice", question: "Why avoid adding properties to objects dynamically?", options: ["Breaks Hidden Classes optimization", "It's illegal", "Memory leak", "Code style"], correctAnswer: 0 }
    ],
    "js-engine-level-5": [
        { id: "je-l5-1", type: "multiple-choice", question: "What is Inline Caching?", options: ["Caching function results", "Caching property lookup offsets", "Caching HTML", "Caching API calls"], correctAnswer: 1 },
        { id: "je-l5-2", type: "multiple-choice", question: "What breaks Inline Caching?", options: ["Changing object shape repeatedly", "Using const", "Using loops", "Calling functions"], correctAnswer: 0 },
        { id: "je-l5-3", type: "coding", question: "Write optimized object creation (consistent keys).", starterCode: "class Point { constructor(x, y) { self.x = x; self.y = y; } }" },
        { id: "je-l5-4", type: "multiple-choice", question: "Does 'delete' keyword affect performance?", options: ["Yes, changes shape/deopts", "No", "Only in strict mode", "Increases speed"], correctAnswer: 0 },
        { id: "je-l5-5", type: "multiple-choice", question: "What represents the 'Shape' of an object in V8?", options: ["Map / Hidden Class", "Prototype", "Constructor", "JSON"], correctAnswer: 0 }
    ],
    "js-engine-level-6": [
        { id: "je-l6-1", type: "multiple-choice", question: "What algo does the 'Old Generation' GC use?", options: ["Mark-Sweep-Compact", "Scavenger", "Reference Counting", "Manual"], correctAnswer: 0 },
        { id: "je-l6-2", type: "multiple-choice", question: "What is the 'Young Generation'?", options: ["New objects survival zone", "Deprecated features", "ES6+ syntax", "Threads"], correctAnswer: 0 },
        { id: "je-l6-3", type: "multiple-choice", question: "What is a 'Memory Leak' in JS?", options: ["Unreachable memory not freed", "Syntax Error", "Stack Overflow", "Slow network"], correctAnswer: 0 },
        { id: "je-l6-4", type: "coding", question: "Identify circular reference pattern that old GC handles.", starterCode: "let a = {}; let b = {}; a.b = b; b.a = a;" },
        { id: "je-l6-5", type: "multiple-choice", question: "Do detached DOM nodes cause leaks?", options: ["Yes", "No", "Only in Chrome", "Never"], correctAnswer: 0 }
    ],
    "js-engine-level-7": [
        { id: "je-l7-1", type: "multiple-choice", question: "What is Ignition?", options: ["V8 Interpreter", "V8 Compiler", "Garbage Collector", "Parser"], correctAnswer: 0 },
        { id: "je-l7-2", type: "multiple-choice", question: "What is TurboFan?", options: ["Optimizing Compiler", "Interpreter", "Profiler", "Linter"], correctAnswer: 0 },
        { id: "je-l7-3", type: "multiple-choice", question: "What triggers 'Deoptimization'?", options: ["Assumption violations (e.g. type change)", " Syntax error", "High memory", "Comments"], correctAnswer: 0 },
        { id: "je-l7-4", type: "multiple-choice", question: "Is JS compiled or interpreted?", options: ["JIT Compiled", "Purely Interpreted", "Pre-compiled", "Transpiled only"], correctAnswer: 0 },
        { id: "je-l7-5", type: "coding", question: "Write a function likely to be optimized (stable types).", starterCode: "function add(a, b) { return a + b; } // Always call with ints" }
    ],
    "js-engine-level-8": [
        { id: "je-l8-1", type: "multiple-choice", question: "Are objects passed by reference?", options: ["Copy of Reference", "Reference", "Value", "Pointer"], correctAnswer: 0 },
        { id: "je-l8-2", type: "multiple-choice", question: "Can you change a const object's property?", options: ["Yes", "No", "Error", "Only in strict mode"], correctAnswer: 0 },
        { id: "je-l8-3", type: "coding", question: "Mutate a passed object inside a function.", starterCode: "function mod(obj) { obj.prop = 1; }" },
        { id: "je-l8-4", type: "multiple-choice", question: "Result: let a=1; let b=a; b=2; a=?", options: ["1", "2", "3", "Error"], correctAnswer: 0 },
        { id: "je-l8-5", type: "multiple-choice", question: "Primitives are immutable?", options: ["True", "False", "Depends", "Only Strings"], correctAnswer: 0 }
    ],
    "js-engine-level-9": [
        { id: "je-l9-1", type: "multiple-choice", question: "What does 'use strict' prevent?", options: ["Accidental globals", "Loops", "Functions", "Objects"], correctAnswer: 0 },
        { id: "je-l9-2", type: "multiple-choice", question: "Can you delete variables in strict mode?", options: ["No", "Yes", "Only local", "Only global"], correctAnswer: 0 },
        { id: "je-l9-3", type: "multiple-choice", question: "Does strict mode change 'this' in globals?", options: ["Yes, becomes undefined", "No", "Becomes null", "Becomes window"], correctAnswer: 0 },
        { id: "je-l9-4", type: "multiple-choice", question: "Are octal literals allowed in strict?", options: ["No", "Yes", "Sometimes", "Only 0o"], correctAnswer: 0 },
        { id: "je-l9-5", type: "coding", question: "Enable strict mode for a function.", starterCode: "function strict() {\n  'use strict';\n}" }
    ],

    // --- MODULE 2: Async ---
    "js-async-level-1": [
        { id: "ja-l1-1", type: "multiple-choice", question: "What does `await` do?", options: ["Pauses execution until a promise is settled", "Stops the program", "Speeds up HTTP requests", "Returns value immediately"], correctAnswer: 0 },
        { id: "ja-l1-2", type: "multiple-choice", question: "Promise.all vs allSettled?", options: ["all fails fast, allSettled doesn't", "Same thing", "all is slower", "allSettled throws error"], correctAnswer: 0 },
        { id: "ja-l1-3", type: "coding", question: "Create a promise that resolves in 1s.", starterCode: "new Promise(r => setTimeout(r, 1000))" },
        { id: "ja-l1-4", type: "multiple-choice", question: "What is the microtask queue?", options: ["Process Promises", "Process DOM events", "Process Timers", "None"], correctAnswer: 0 },
        { id: "ja-l1-5", type: "multiple-choice", question: "SetTimeout(fn, 0) runs when?", options: ["After stack empty", "Immediately", "Before stack", "Never"], correctAnswer: 0 }
    ],

    // --- MODULE 3: Prototypes ---
    "js-prototypes-level-1": [
        { id: "jp-l1-1", type: "multiple-choice", question: "What leads the prototype chain?", options: ["Object.prototype", "Array.prototype", "null", "Function.prototype"], correctAnswer: 2 },
        { id: "jp-l1-2", type: "multiple-choice", question: "Property to check object's prototype?", options: ["__proto__", "prototype", "parent", "super"], correctAnswer: 0 },
        { id: "jp-l1-3", type: "coding", question: "Create null-prototype object.", starterCode: "Object.create(null)" },
        { id: "jp-l1-4", type: "multiple-choice", question: "Does Object.create() set the prototype?", options: ["Yes", "No", "Only if null", "Deprecated"], correctAnswer: 0 },
        { id: "jp-l1-5", type: "multiple-choice", question: "Difference between __proto__ and prototype?", options: ["Instance vs Constructor property", "Same", "Internal vs External", "None"], correctAnswer: 0 }
    ],

    // --- MODULE 4: DOM ---
    "js-dom-level-1": [
        { id: "jd-l1-1", type: "multiple-choice", question: "What does DOM stand for?", options: ["Document Object Model", "Disk Object Mode", "Data Orientation Model", "Display Object Method"], correctAnswer: 0 },
        { id: "jd-l1-2", type: "multiple-choice", question: "Method to find element by ID?", options: ["getElementById", "selectID", "findID", "queryID"], correctAnswer: 0 },
        { id: "jd-l1-3", type: "coding", question: "Log innerText of body.", starterCode: "console.log(document.body.innerText)" },
        { id: "jd-l1-4", type: "multiple-choice", question: "Which is faster?", options: ["getElementById", "querySelector", "Same", "xpath"], correctAnswer: 0 },
        { id: "jd-l1-5", type: "multiple-choice", question: "What is the root node?", options: ["document", "window", "html", "body"], correctAnswer: 0 }
    ],

    // --- MODULE 5: Node.js ---
    "js-node-level-1": [
        { id: "jn-l1-1", type: "multiple-choice", question: "Is Node.js multi-threaded?", options: ["No, single threaded event loop", "Yes, one thread per request", "Yes, hybrid", "Only in cluster mode"], correctAnswer: 0 },
        { id: "jn-l1-2", type: "multiple-choice", question: "Default module system in Node?", options: ["CommonJS (require)", "ESM (import)", "AMD", "UMD"], correctAnswer: 0 },
        { id: "jn-l1-3", type: "coding", question: "Import 'fs' module.", starterCode: "const fs = require('fs');" },
        { id: "jn-l1-4", type: "multiple-choice", question: "What object represents the global scope in Node?", options: ["global", "window", "root", "process"], correctAnswer: 0 },
        { id: "jn-l1-5", type: "multiple-choice", question: "What is libuv?", options: ["Async I/O library", "HTTP server", "Render engine", "Database"], correctAnswer: 0 }
    ],

    // --- MODULE 6: Functional ---
    "js-functional-level-1": [
        { id: "jf-l1-1", type: "multiple-choice", question: "What is a Pure Function?", options: ["Same input -> Same output, No side effects", "No arguments", "No return value", "Uses 'this'"], correctAnswer: 0 },
        { id: "jf-l1-2", type: "multiple-choice", question: "What is Immutability?", options: ["Cannot be changed after creation", "Cannot be deleted", "Cannot be copied", "Constant time access"], correctAnswer: 0 },
        { id: "jf-l1-3", type: "coding", question: "Write a pure add function.", starterCode: "const add = (a, b) => a + b;" },
        { id: "jf-l1-4", type: "multiple-choice", question: "What is HOF (Higher Order Function)?", options: ["Takes/Returns a function", "Called first", "Has high priority", "Recursion"], correctAnswer: 0 },
        { id: "jf-l1-5", type: "multiple-choice", question: "Which is a functional method?", options: ["map", "for", "while", "do-while"], correctAnswer: 0 }
    ]
};
