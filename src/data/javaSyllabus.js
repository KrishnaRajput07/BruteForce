export const JAVA_SYLLABUS = [
    {
        id: "java-jvm",
        module: "JVM Architecture & Execution",
        levels: [
            { level: 1, title: "Build Pipeline", topics: ["javac", "Bytecode", "Class Files"] },
            { level: 2, title: "JDK vs JRE vs JVM", topics: ["Runtime Structure", "Native Interface", "Platform Independence"] },
            { level: 3, title: "Class Loaders", topics: ["Bootstrap", "Extension", "Application", "Delegation Model"] },
            { level: 4, title: "Memory Areas", topics: ["Heap", "Stack", "Method Area", "PC Register"] },
            { level: 5, title: "Stack Frames", topics: ["Local Variables", "Operand Stack", "Frame Data"] },
            { level: 6, title: "Object Allocation", topics: ["TLABs", "Eden Space", "Tenured Gen"] },
            { level: 7, title: "Garbage Collection", topics: ["Minor vs Major GC", "Roots", "Stop-the-world"] },
            { level: 8, title: "JIT & HotSpot", topics: ["C1/C2 Compilers", "OSR", "Profile-guided optimization"] },
            { level: 9, title: "JVM Tuning", topics: ["Flags", "Heap Sizing", "GC Logging"] }
        ]
    },
    {
        id: "java-core",
        module: "Core Java & String Internals",
        levels: [
            { level: 1, title: "Data Types & Variables", topics: ["Primitives", "Scope", "Initialization"] },
            { level: 2, title: "Pass-by-Value", topics: ["References", "Stack memory", "Method calls"] },
            { level: 3, title: "String Internals", topics: ["Immutability", "String Pool", "intern()"] },
            { level: 4, title: "StringBuilder/Buffer", topics: ["Mutability", "Synchronization", "Performance"] },
            { level: 5, title: "Wrapper Classes", topics: ["Autoboxing", "Integer Cache", "NullPointerException"] },
            { level: 6, title: "Contracts", topics: ["equals()", "hashCode()", "Identity vs Equality"] },
            { level: 7, title: "Static & Final", topics: ["Class variables", "Instance variables", "Constants"] },
            { level: 8, title: "Exception Handling", topics: ["Checked vs Unchecked", "Try-with-resources", "Suppressed"] },
            { level: 9, title: "Reflection Basics", topics: ["Class object", "Dynamic invocation", "Security"] }
        ]
    },
    {
        id: "java-oop",
        module: "OOP & Interface Design",
        levels: [
            { level: 1, title: "Classes & Objects", topics: ["State", "Behavior", "Identity"] },
            { level: 2, title: "Inheritance", topics: ["extends", "super", "Constructors"] },
            { level: 3, title: "Polymorphism", topics: ["Overloading", "Overriding", "Dynamic Dispatch"] },
            { level: 4, title: "Interfaces", topics: ["Contracts", "Multiple Interface inheritance", "Markers"] },
            { level: 5, title: "Abstract Classes", topics: ["Partial implementation", "Template Method Pattern"] },
            { level: 6, title: "Encapsulation", topics: ["Access Modifiers", "Getters/Setters", "Invariants"] },
            { level: 7, title: "Composition", topics: ["Has-a relationship", "Delegation", "Dependency Injection"] },
            { level: 8, title: "SOLID Principles I", topics: ["SRP", "OCP", "LSP"] },
            { level: 9, title: "SOLID Principles II", topics: ["ISP", "DIP", "Design Patterns"] }
        ]
    },
    {
        id: "java-collections",
        module: "Collections & Patterns",
        levels: [
            { level: 1, title: "List Interface", topics: ["ArrayList", "LinkedList", "Vector"] },
            { level: 2, title: "Set Interface", topics: ["HashSet", "TreeSet", "LinkedHashSet"] },
            { level: 3, title: "Map Interface", topics: ["HashMap", "TreeMap", "Internal Hashing"] },
            { level: 4, title: "Hashing Mechanics", topics: ["Buckets", "Collisions", "Load Factor"] },
            { level: 5, title: "Iteration", topics: ["Fail-fast", "Fail-safe", "Spliterators"] },
            { level: 6, title: "Queue & Deque", topics: ["PriorityQueue", "ArrayDeque", "BlockingQueue"] },
            { level: 7, title: "Comparators", topics: ["Comparable", "Comparator", "Sorting"] },
            { level: 8, title: "Streams API", topics: ["Map/Reduce", "Collectors", "Parallel Streams"] },
            { level: 9, title: "Concurrent Collections", topics: ["ConcurrentHashMap", "CopyOnWriteArrayList", "Atomic Ops"] }
        ]
    },
    {
        id: "java-concurrency",
        module: "Multithreading",
        levels: [
            { level: 1, title: "Threads Basics", topics: ["Runnable", "Thread", "Start vs Run"] },
            { level: 2, title: "Lifecycle", topics: ["New", "Runnable", "Blocked", "Terminated"] },
            { level: 3, title: "Synchronization", topics: ["synchronized block", "Monitors", "Locks"] },
            { level: 4, title: "Volatile", topics: ["Visibility", "Memory Barriers", "Atomicity issues"] },
            { level: 5, title: "Wait & Notify", topics: ["Inter-thread communication", "Spurious wakeups"] },
            { level: 6, title: "ExecutorService", topics: ["Thread Pools", "Futures", "Callables"] },
            { level: 7, title: "Atomic Variables", topics: ["CAS", "AtomicInteger", "LongAdder"] },
            { level: 8, title: "Locks API", topics: ["ReentrantLock", "ReadWriteLock", "Conditions"] },
            { level: 9, title: "Advanced Async", topics: ["CompletableFuture", "ForkJoinPool", "Virtual Threads"] }
        ]
    },
    {
        id: "java-sys-design",
        module: "I/O & System Design",
        levels: [
            { level: 1, title: "File I/O", topics: ["Streams", "Readers", "Writers"] },
            { level: 2, title: "NIO", topics: ["Buffers", "Channels", "Selectors"] },
            { level: 3, title: "Serialization", topics: ["Serializable", "Externalizable", "versionUID"] },
            { level: 4, title: "Networking", topics: ["Sockets", "HTTP Client", "GRPC"] },
            { level: 5, title: "Memory Leaks", topics: ["WeakReferences", "Analysis", "Heap Dumps"] },
            { level: 6, title: "Caching", topics: ["LRU", "SoftReferences", "Guava/Caffeine"] },
            { level: 7, title: "Proxies", topics: ["Dynamic Proxy", "CGLIB", "Aspects"] },
            { level: 8, title: "Security", topics: ["ClassLoader isolation", "SecurityManager", "Cryptography"] },
            { level: 9, title: "Modern Java", topics: ["Records", "Switch Expressions", "Pattern Matching"] }
        ]
    }
];
