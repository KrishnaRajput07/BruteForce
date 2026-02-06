export const CPP_SYLLABUS = [
    {
        id: "cpp-exec-model",
        module: "The C++ Execution Model",
        description: "Understand the lifecycle of a C++ program from source to execution.",
        levels: [
            { level: 1, title: "The Build Pipeline", topics: ["Preprocessing", "Compilation Units", "Object Files", "Linking"] },
            { level: 2, title: "Error Identification", topics: ["Linker Errors", "Compiler Errors", "Runtime Errors", "Warnings"] },
            { level: 3, title: "The Stack Memory", topics: ["Stack Frames", "Automatic Storage", "LIFO", "Stack Overflow"] },
            { level: 4, title: "The Heap Memory", topics: ["Dynamic Storage", "New/Delete", "Fragmentation", "Allocation Cost"] },
            { level: 5, title: "Static vs. Dynamic Linking", topics: ["Libraries", "DLLs/Shared Objects", "Symbol Resolution", "Executable Size"] },
            { level: 6, title: "Constant Correctness", topics: ["Const Pointers", "Const Methods", "Constexpr", "Physical vs Logical Const"] },
            { level: 7, title: "Inline & Macros", topics: ["Inline Functions", "Macro Pitfalls", "ODR (One Def Rule)", "Performance"] },
            { level: 8, title: "Memory Alignment & Padding", topics: ["Structure Padding", "Alignof/Alignas", "Cache Lines", "Bus Width"] },
            { level: 9, title: "RAII Foundation", topics: ["Resource Acquisition", "Destructor Semantics", "Scope-Bound Resources", "Exception Safety"] },
            { level: 10, title: "Executable Lifecycle", topics: ["Entry Point", "Static Initialization", "Program Termination", "Exit Handlers"] }
        ]
    },
    {
        id: "cpp-memory",
        module: "Memory Mastery (Pointers & Refs)",
        description: "Master modern C++ memory management and smart pointers.",
        levels: [
            { level: 1, title: "Reference vs. Pointer", topics: ["Nullability", "Rebinding", "Syntax Differences", "Use Cases"] },
            { level: 2, title: "Pointer Arithmetic", topics: ["Array Traversal", "Ptrdiff_t", "Increment/Decrement", "Bounds Checking"] },
            { level: 3, title: "The Const-Pointer Matrix", topics: ["Const Ptr to Const", "Ptr to Const", "Const Ptr", "Read-only Views"] },
            { level: 4, title: "Dangling & Wild Pointers", topics: ["Use-after-free", "Uninitialized Ptrs", "Ownership Issues", "Debugging"] },
            { level: 5, title: "Double Pointers", topics: ["Ptr to Ptr", "2D Arrays", "Output Parameters", "Handles"] },
            { level: 6, title: "Void Pointers & Casting", topics: ["Static Cast", "Reinterpret Cast", "Type Erasure", "C-Style Cast Dangers"] },
            { level: 7, title: "Array Decay", topics: ["Function Parameters", "Sizeof traps", "Standard Array", "Span (C++20)"] },
            { level: 8, title: "Smart Pointers (unique_ptr)", topics: ["Exclusive Ownership", "Move Semantics", "Custom Deleters", "Make_unique"] },
            { level: 9, title: "Reference Counting (shared_ptr)", topics: ["Shared Ownership", "Control Block", "Overhead", "Make_shared"] },
            { level: 10, title: "Cyclic Dependencies (weak_ptr)", topics: ["Breaking Cycles", "Observer Pattern", "Locking", "Expiration"] }
        ]
    },
    {
        id: "cpp-oop",
        module: "OOP & Object Lifecycle",
        description: "Design robust object-oriented systems with modern C++.",
        levels: [
            { level: 1, title: "Constructor Chain & Init Lists", topics: ["Member Initialization", "Delegating Constructors", "Order of Init", "Default Args"] },
            { level: 2, title: "The Copy Lifecycle", topics: ["Copy Constructor", "Copy Assignment", "Rule of Three", "Self-Assignment"] },
            { level: 3, title: "Shallow vs. Deep Copy", topics: ["Resource Duplication", "Memberwise Copy", "Clone Pattern", "Prohibiting Copy"] },
            { level: 4, title: "Virtual Destructors", topics: ["Polymorphic Deletion", "Memory Leaks", "Base Classes", "VTable"] },
            { level: 5, title: "vTable & vPtr Mechanics", topics: ["Dynamic Dispatch", "Object Layout", "Overhead", "Devirtualization"] },
            { level: 6, title: "Pure Virtuals & Interfaces", topics: ["Abstract Classes", "Interface Segregation", "Contracts", "Implementation Inheritance"] },
            { level: 7, title: "The Diamond Problem", topics: ["Multiple Inheritance", "Virtual Inheritance", "Ambiguity Resolution", "Design Flaws"] },
            { level: 8, title: "Object Slicing", topics: ["Value vs Reference", "Copying Derived to Base", "Polymorphism Loss", "Prevention"] },
            { level: 9, title: "SOLID Principles (S & O)", topics: ["SRP", "OCP", "Refactoring", "Extension points"] },
            { level: 10, title: "SOLID Principles (L, I, D)", topics: ["LSP", "ISP", "DIP", "Dependency Injection"] }
        ]
    },
    {
        id: "cpp-stl",
        module: "STL & Data Structure Internals",
        description: "Efficiently use the Standard Template Library.",
        levels: [
            { level: 1, title: "Vector Internals", topics: ["Dynamic Arrays", "Capacity vs Size", "Reallocation math", "Contiguous Memory"] },
            { level: 2, title: "List vs. Deque", topics: ["Doubly Linked List", "Chunked Arrays", "Cache friendliness", "Iterator validity"] },
            { level: 3, title: "Map vs. Unordered Map", topics: ["Red-Black Tree", "Hash Table", "Ordering guarantees", "Time Complexity"] },
            { level: 4, title: "Hash Collisions & Buckets", topics: ["Load Factor", "Chaining", "Hash Functions", "Rehashing"] },
            { level: 5, title: "Iterator Invalidation", topics: ["Modification rules", "Stable Iterators", "Undefined Behavior", "Debugging"] },
            { level: 6, title: "Set & Multiset", topics: ["Unique keys", "Sorted ranges", "Node Extraction", "Set Algebra"] },
            { level: 7, title: "Priority Queues & Heaps", topics: ["Binary Heap", "Make_heap", "Push/Pop operations", "Dijkstra impl"] },
            { level: 8, title: "Functors & Lambdas", topics: ["Function Objects", "Captures", "Closures", "Std::function"] },
            { level: 9, title: "Algorithms & Sorting", topics: ["Std::sort", "Std::transform", "Binary_search", "Predicate Logic"] },
            { level: 10, title: "Custom Allocators", topics: ["Memory Pools", "Short-lived objects", "Arena allocation", "PMR (Polymorphic Memory Resources)"] }
        ]
    },
    {
        id: "cpp-concurrency",
        module: "Concurrency & Multithreading",
        description: "Write safe and efficient concurrent code.",
        levels: [
            { level: 1, title: "Thread Lifecycle", topics: ["Std::thread", "Join vs Detach", "Thread IDs", "Hardware Concurrency"] },
            { level: 2, title: "Mutex & Scoped Locking", topics: ["Std::mutex", "Lock_guard", "Unique_lock", "Deadlock Prevention"] },
            { level: 3, title: "Race Conditions & Data Races", topics: ["Shared State", "Critical Sections", "Torn Reads", "Sanitizers"] },
            { level: 4, title: "Deadlock Strategies", topics: ["Lock Ordering", "Try_lock", "Timeouts", "Resource Hierarchy"] },
            { level: 5, title: "Condition Variables", topics: ["Wait/Notify", "Spurious Wakeups", "Producer-Consumer", "Predicates"] },
            { level: 6, title: "Future, Promise, and Async", topics: ["Task-based Parallelism", "Return values", "Exception propagation", "Std::launch"] },
            { level: 7, title: "Atomic Operations", topics: ["Std::atomic", "CAS (Compare-Exchange)", "Lock-free", "Fetch_add"] },
            { level: 8, title: "Memory Ordering", topics: ["Sequential Consistency", "Acquire/Release", "Relaxed limits", "Fences"] },
            { level: 9, title: "Thread Pools", topics: ["Worker Threads", "Task Queues", "Load Balancing", "Context Switching Cost"] },
            { level: 10, title: "False Sharing & Cache", topics: ["Cache Coherency", "Padding alignment", "Performance Killers", "Hardware Threads"] }
        ]
    },
    {
        id: "cpp-algo",
        module: "Algorithmic Thinking (C++ Specific)",
        description: "Optimal algorithmic implementation using C++.",
        levels: [
            { level: 1, title: "Two Pointers Pattern", topics: ["In-place array manipulation", "Floyd's Cycle Finding", "Merging sorted", "Partitioning"] },
            { level: 2, title: "Sliding Window", topics: ["Sub-array problems", "Deque for max window", "String permutations", "Sizing strategies"] },
            { level: 3, title: "Binary Search Variations", topics: ["Lower_bound", "Upper_bound", "Answer Space Search", "Rotated Arrays"] },
            { level: 4, title: "Prefix Sums & Hashing", topics: ["Range queries", "Sub-array sum equals K", "Rolling Hash", "XOR tricks"] },
            { level: 5, title: "Monotonic Structures", topics: ["Monotonic Stack", "Next Greater Element", "Monotonic Queue", "Histogram area"] },
            { level: 6, title: "Tree Reasoning", topics: ["DFS/BFS Iterative", "Tree Diameter", "LCA", "Path Sums"] },
            { level: 7, title: "Graph Traversal Logic", topics: ["Adjacency Lists", "Connected Components", "Bipartite Check", "Cycle Detection"] },
            { level: 8, title: "DP State Design", topics: ["Memoization", "Iterative DP", "Space Optimization", "Knapsack variants"] },
            { level: 9, title: "Greedy vs. DP Decision", topics: ["Interval Scheduling", "Local optimization", "Matroids", "Proof of optimality"] },
            { level: 10, title: "Scale & Trade-offs", topics: ["Time vs Space", "Int overflow", "Pass by value/ref decision", "Library vs Custom"] }
        ]
    }
];
