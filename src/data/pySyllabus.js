export const PYTHON_SYLLABUS = [
    {
        id: "py-mod-1",
        module: "Python Fundamentals & Syntax",
        description: "Master the building blocks of Python from variables to memory management.",
        levels: [
            { level: 1, title: "Variables & Types", topics: ["Dynamic Typing", "Primitive Types", "Type Casting", "String Formatting"] },
            { level: 2, title: "Control Flow Mastery", topics: ["Conditionals", "Advanced Loops", "Walrus Operator", "Pattern Matching (3.10+)"] },
            { level: 3, title: "Functions & Scope", topics: ["LEGB Rule", "Default Mutable Arguments", "Keyword-Only Args", "Recursion Basics"] },
            { level: 4, title: "Memory Model Basics", topics: ["Variables as References", "Object Identity (id())", "Intering", "Garbage Collection Basics"] },
            { level: 5, title: "List Comprehensions", topics: ["Nested Comprehensions", "Generator Expressions", "Set/Dict Comprehensions", "Performance vs Loops"] },
            { level: 6, title: "Error Handling", topics: ["Try-Except-Else-Finally", "Custom Exceptions", "Exception Chaining", "Context Managers Intro"] },
            { level: 7, title: "Modules & Packages", topics: ["Import System", "__init__.py", "Circular Imports", "Virtual Environments"] },
            { level: 8, title: "File I/O & Streams", topics: ["Context Managers (with open)", "Binary vs Text Mode", "JSON Serialization", "Buffering"] },
            { level: 9, title: "Internals Deep Dive", topics: ["CPython Bytecode", "GIL Basics", "AST Parsing", "Disassembler"] }
        ]
    },
    {
        id: "py-mod-2",
        module: "Data Structures & Collections",
        description: "Deep dive into Python's built-in and standard library data structures.",
        levels: [
            { level: 1, title: "Lists Under the Hood", topics: ["Dynamic Arrays", "Amortized Analysis", "Slicing Mechanics", "Memory Layout"] },
            { level: 2, title: "Dictionaries & Hashing", topics: ["Hash Tables", "Collision Resolution", "Dict Views", "Custom Hashing"] },
            { level: 3, title: "Sets & FrozenSets", topics: ["Set Theory Operations", "Membership Testing", "Immutable Sets", "Applications"] },
            { level: 4, title: "Tuples & NamedTuples", topics: ["Immutability Benefits", "NamedTuple vs DataClass", "Unpacking Patterns", "Memory Efficiency"] },
            { level: 5, title: "Strings Advanced", topics: ["Unicode & Encodings", "String Interning", "Regex Basics", "F-String Internals"] },
            { level: 6, title: "Queues & Stacks", topics: ["Deque (Double-ended Queue)", "LifoQueue", "Thread-safe Queues", "Implementation"] },
            { level: 7, title: "Heaps & Priority Queues", topics: ["Heapq Module", "Min-Heap vs Max-Heap", "K-th Largest Elements", "Scheduling"] },
            { level: 8, title: "DefaultDict & Counter", topics: ["Collections Module", "Frequency Analysis", "Missing Key Handling", "Subclassing Dict"] },
            { level: 9, title: "Weak References", topics: ["WeakRef Module", "Caching", "Cyclic References", "Memory Leaks"] }
        ]
    },
    {
        id: "py-mod-3",
        module: "Object-Oriented Programming",
        description: "Architect scalable systems using Classes, Inheritance, and Design Patterns.",
        levels: [
            { level: 1, title: "Classes & Objects", topics: ["Self Keyword", "Instance vs Class Vars", "Methods", "Constructors"] },
            { level: 2, title: "Encapsulation", topics: ["Access Modifiers", "Properties (@property)", "Getters/Setters", "Name Mangling"] },
            { level: 3, title: "Inheritance & Polymorphism", topics: ["Super()", "Method Overriding", "Duck Typing", "Abstract Base Classes"] },
            { level: 4, title: "Magic Methods (Dunder)", topics: ["__str__ vs __repr__", "__eq__", "__len__", "Operator Overloading"] },
            { level: 5, title: "Composition vs Inheritance", topics: ["Has-a vs Is-a", "Mixin Classes", "Dependency Injection", "Coupling"] },
            { level: 6, title: "Multiple Inheritance", topics: ["MRO (Method Resolution Order)", "C3 Linearization", "Diamond Problem", "Super() nuances"] },
            { level: 7, title: "Metaclasses", topics: ["Type vs Class", "Class Creation Interception", "Registry Pattern", "Validation"] },
            { level: 8, title: "Dataclasses", topics: ["@dataclass", "Field Factory", "Immutability (frozen)", "Post-Init Processing"] },
            { level: 9, title: "SOLID Principles", topics: ["Single Responsibility", "Open/Closed", "Liskov Substitution", "Interface Segregation", "Dependency Inversion"] }
        ]
    },
    {
        id: "py-mod-4",
        module: "Functional Programming",
        description: "Embrace immutability, pure functions, and higher-order logic.",
        levels: [
            { level: 1, title: "Pure Functions", topics: ["Side Effects", "Referential Transparency", "First-Class Functions", "Lambda Calculus"] },
            { level: 2, title: "Map, Filter, Reduce", topics: ["Functional Primitives", "Itertools Module", "Performance vs Loops", "Readability"] },
            { level: 3, title: "Closures & Scope", topics: ["Nonlocal Keyword", "Lexical Scoping", "Data Hiding", "Factory Functions"] },
            { level: 4, title: "Decorators Basics", topics: ["Function Wrappers", "@syntax", "Higher Order Decorators", "Logging/Timing"] },
            { level: 5, title: "Advanced Decorators", topics: ["Parameterized Decorators", "Class Decorators", "Preserving Metadata", "Functools"] },
            { level: 6, title: "Generators & Yield", topics: ["Lazy Evaluation", "Infinite Sequences", "Pipelines", "Yield From"] },
            { level: 7, title: "Iterators & Iterables", topics: ["__iter__ & __next__", "StopIteration", "Custom Iterators", "Slicing Iterables"] },
            { level: 8, title: "Functools & Partials", topics: ["Partial Functions", "LRU Cache", "Single Dispatch", "Total Ordering"] },
            { level: 9, title: "Monads Concept", topics: ["Maybe/Optional", "Result Pattern", "Railway Oriented Programming", "Return/Bind"] }
        ]
    },
    {
        id: "py-mod-5",
        module: "Asynchronous Programming",
        description: "Write non-blocking code for high-performance I/O bound applications.",
        levels: [
            { level: 1, title: "Concurrency vs Parallelism", topics: ["Threading vs Multiprocessing", "I/O Bound vs CPU Bound", "GIL Constraints", "Processes"] },
            { level: 2, title: "Threading Basics", topics: ["Thread Lifecycle", "Daemon Threads", "Joins", "Race Conditions"] },
            { level: 3, title: "Synchronization", topics: ["Locks & Mutexes", "Semaphores", "Events", "Deadlocks"] },
            { level: 4, title: "AsyncIO Event Loop", topics: ["Event Loop Mechanics", "Coroutines", "Awaitable Objects", "Tasks"] },
            { level: 5, title: "Async/Await Patterns", topics: ["Concurrent Execution (gather)", "Timeouts", "Task Groups", "Async Context Managers"] },
            { level: 6, title: "Multiprocessing", topics: ["Process Pool", "Shared Memory", "Pipes & Queues", "Bypassing GIL"] },
            { level: 7, title: "Executors & Futures", topics: ["ThreadPoolExecutor", "ProcessPoolExecutor", "Future Objects", "Callbacks"] },
            { level: 8, title: "Async Generators", topics: ["Async Iterators", "Async Comprehensions", "Streaming Data", "Backpressure"] },
            { level: 9, title: "High Perf Architecture", topics: ["Reactor Pattern", "UVLoop", "C10K Problem", "Non-blocking Network I/O"] }
        ]
    },
    {
        id: "py-mod-6",
        module: "Algorithms & Complexity",
        description: "Sharpen your problem-solving skills with standard algorithmic techniques.",
        levels: [
            { level: 1, title: "Big O Analysis", topics: ["Time Complexity", "Space Complexity", "Worst/Avg/Best Case", "Amortized Cost"] },
            { level: 2, title: "Sorting & Searching", topics: ["Merge/Quick/Heap Sort", "Binary Search", "Stability", "Hybrid Sort (Timsort)"] },
            { level: 3, title: "Sliding Window", topics: ["Fixed vs Variable Size", "Two Pointers", "String Substrings", "Optimization"] },
            { level: 4, title: "Recursion & Backtracking", topics: ["State Space Tree", "Pruning", "Memoization", "Classic Puzzles"] },
            { level: 5, title: "Dynamic Programming 1", topics: ["Top-down vs Bottom-up", "1D Problems", "Fibonacci/Stairs", "Greedy Choice"] },
            { level: 6, title: "Dynamic Programming 2", topics: ["2D Grid Problems", "Knapsack Variations", "LCS/LIS", "Bitmask DP"] },
            { level: 7, title: "Graph Traversal", topics: ["BFS vs DFS", "Connected Components", "Cycle Detection", "Topological Sort"] },
            { level: 8, title: "Shortest Paths", topics: ["Dijkstra", "Bellman-Ford", "Floyd-Warshall", "A* Search"] },
            { level: 9, title: "Tree Algorithms", topics: ["Trie (Prefix Tree)", "Segment Trees", "Fenwick Trees", "Union Find"] }
        ]
    },
    {
        id: "py-mod-7",
        module: "System Design Patterns",
        description: "Design scalable, distributed systems and understand architectural patterns.",
        levels: [
            { level: 1, title: "Design Principles", topics: ["KISS, DRY, YAGNI", "Law of Demeter", "Inversion of Control", "Separation of Concerns"] },
            { level: 2, title: "Creational Patterns", topics: ["Singleton", "Factory", "Builder", "Prototype"] },
            { level: 3, title: "Structural Patterns", topics: ["Adapter", "Decorator", "Facade", "Proxy"] },
            { level: 4, title: "Behavioral Patterns", topics: ["Observer", "Strategy", "Command", "State"] },
            { level: 5, title: "Distributed Basics", topics: ["CAP Theorem", "ACID vs BASE", "Horizontal vs Vertical Scaling", "Load Balancing"] },
            { level: 6, title: "Caching Strategies", topics: ["Cache-Aside", "Write-Through", "Eviction Policies (LRU/LFU)", "Redis Basics"] },
            { level: 7, title: "Database Patterns", topics: ["Sharding", "Replication", "Consistent Hashing", "Polyglot Persistence"] },
            { level: 8, title: "Messaging & Queues", topics: ["Pub/Sub", "Message Brokers (Kafka)", "Event Sourcing", "CQRS"] },
            { level: 9, title: "Microservices", topics: ["Service Discovery", "Circuit Breakers", "API Gateways", "Saga Pattern"] }
        ]
    },
    {
        id: "py-mod-8",
        module: "Testing & Debugging",
        description: "Ensure code quality with robust testing suites and debugging techniques.",
        levels: [
            { level: 1, title: "Unit Testing Basics", topics: ["Unittest Module", "Assertions", "Test Discovery", "Skipping Tests"] },
            { level: 2, title: "Pytest Framework", topics: ["Fixtures", "Parametrization", "Markers", "Plugins"] },
            { level: 3, title: "Mocking & Patching", topics: ["Unittest.mock", "Patch Decorator", "Side Effects", "Spy Objects"] },
            { level: 4, title: "Test Driven Development", topics: ["Red-Green-Refactor", "Writing Testable Code", "Coverage Analysis", "Regression Testing"] },
            { level: 5, title: "Debugging Tools", topics: ["PDB/IPDB", "Breakpoints", "Stack Inspection", "Post-Mortem Debugging"] },
            { level: 6, title: "Performance Profiling", topics: ["CProfile", "Timeit", "Memory Profiling", "Flame Graphs"] },
            { level: 7, title: "Integration Testing", topics: ["Database Fixtures", "Docker Containers", "API Testing", "End-to-End Tests"] },
            { level: 8, title: "Static Analysis", topics: ["MyPy (Type Checking)", "Linting (Pylint/Ruff)", "Cyclomatic Complexity", "Security Scans"] },
            { level: 9, title: "Property Based Testing", topics: ["Hypothesis Library", "Fuzzing", "Invariant Checking", "Generative Testing"] }
        ]
    },
    {
        id: "py-mod-9",
        module: "Performance Optimization",
        description: "Squeeze every drop of performance out of Python for high-scale apps.",
        levels: [
            { level: 1, title: "Benchmarking", topics: ["Baselines", "Statistical Significance", "Micro-benchmarks", "External Factors"] },
            { level: 2, title: "Algorithmic Efficiency", topics: ["Complexity Reduction", "Data Structure Choice", "Loop Optimization", "Branch Prediction"] },
            { level: 3, title: "Memory Optimization", topics: ["Slots", "Generators", "Interning", "Object Overhead Reduction"] },
            { level: 4, title: "C-Extensions", topics: ["Cython Basics", "CTypes", "C-API Intro", "Compiling Modules"] },
            { level: 5, title: "NumPy & Vectorization", topics: ["Broadcasting", "SIMD Operations", "Contiguous Memory", "UFuncs"] },
            { level: 6, title: "JIT Compilation", topics: ["PyPy", "Numba", "Tracing JIT", "Warm-up Time"] },
            { level: 7, title: "Parallel Computing", topics: ["Dask", "Ray", "Distributed Tasks", "GPU Acceleration"] },
            { level: 8, title: "Network Optimization", topics: ["Protocol Buffers", "gRPC", "Compression", "Connection Pooling"] },
            { level: 9, title: "Production Tuning", topics: ["Gunicorn/uWSGI configs", "GC Tuning", "Kernel Parameters", "Observability"] }
        ]
    }
];
