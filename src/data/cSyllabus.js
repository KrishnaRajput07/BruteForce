export const C_SYLLABUS = [
    {
        id: "c-memory",
        module: "C Memory Model & Pointers",
        description: "Master the low-level memory management that makes C powerful.",
        levels: [
            { level: 1, title: "The Compilation Pipeline", topics: ["Preprocessor", "Compilation", "Assembly", "Linking"] },
            { level: 2, title: "Pointer Arithmetic & Types", topics: ["Pointer Syntax", "Void Pointers", "Pointer to Pointer", "Null Pointers"] },
            { level: 3, title: "Arrays and Strings", topics: ["Array Decay", "String Literals", "Buffer Overflows", "Multidimensional Arrays"] },
            { level: 4, title: "Dynamic Memory Management", topics: ["Malloc/Free", "Calloc vs Realloc", "Memory Leaks", "Fragmentations"] },
            { level: 5, title: "Structs, Unions & Alignment", topics: ["Struct Padding", "Bit Fields", "Union Aliasing", "Memory Layout"] },
            { level: 6, title: "Function Pointers & Callbacks", topics: ["Qsort comparator", "Event Handlers", "Jump Tables", "Map/Filter implementation"] },
            { level: 7, title: "Storage Classes & Scope", topics: ["Static vs Extern", "Register Keyword", "Block Scope", "Linkage"] },
            { level: 8, title: "The Stack and Recursion", topics: ["Stack Frames", "Stack Overflow", "Recursive Descent", "Tail Call Optimization"] },
            { level: 9, title: "Bitwise Manipulation", topics: ["Bit Masks", "Shifting", "XOR Swap", "Hardware Registers"] },
            { level: 10, title: "Standard Library & File I/O", topics: ["Stdio Buffering", "File descriptors", "Errno", "Binary I/O"] }
        ]
    },
    {
        id: "c-advanced",
        module: "Advanced C & System Programming",
        description: "Deep dive into system calls, processes, and optimization.",
        levels: [
            { level: 1, title: "File I/O & Streams", topics: ["Fopen modes", "Fseek/Ftell", "Buffering policies", "Pipelines"] },
            { level: 2, title: "The Preprocessor in Depth", topics: ["Macro Magic", "Conditional Compilation", "Stringification", "Include Guards"] },
            { level: 3, title: "Variadic Functions", topics: ["stdarg.h", "vprintf", "Type Safety Issues", "Sentinel values"] },
            { level: 4, title: "Signal Handling & Interrupts", topics: ["Sigaction", "Reentrancy", "Volatile usage", "Async Safety"] },
            { level: 5, title: "Process Control", topics: ["Fork/Exec pattern", "Waitpid", "Zombie Processes", "Copy-on-write"] },
            { level: 6, title: "IPC & Pipes", topics: ["Unnamed Pipes", "Named FIFOs", "Shared Memory", "Semaphores"] },
            { level: 7, title: "Socket Programming Basics", topics: ["Socket API", "Bind/Listen/Accept", "TCP vs UDP", "Byte Ordering"] },
            { level: 8, title: "Terminal I/O & Control", topics: ["Termios", "Raw mode", "Escape codes", "Signals (SIGINT)"] },
            { level: 9, title: "Resource Limits & Quotas", topics: ["Ulimit", "Rusage", "Memory constraints", "Priority (Nice)"] },
            { level: 10, title: "System-Level File Locking", topics: ["Flock", "Advisory locking", "Deadlock scenarios", "Race conditions"] }
        ]
    },
    {
        id: "c-optimization",
        module: "Low-Level Optimization & Hardware",
        description: "Squeeze maximum performance closer to the metal.",
        levels: [
            { level: 1, title: "Bit Manipulation Mastery", topics: ["Population Count", "Leading Zeros", "Bit hacks", "Endianness"] },
            { level: 2, title: "Inline Assembly & Intrinsics", topics: ["Asm volatile", "Register constraints", "SIMD Types", "Compiler barriers"] },
            { level: 3, title: "Cache Locality & Performance", topics: ["Spatial Locality", "Temporal Locality", "False Sharing", "Cache lines"] },
            { level: 4, title: "SIMD & Vectorization", topics: ["Auto-vectorization", "SSE/AVX", "Data Parallelism", "Alignment"] },
            { level: 5, title: "GPU Interfacing Basics", topics: ["CUDA basics (conceptual)", "OpenCL", "Memory transfer", "Kernel execution"] },
            { level: 6, title: "Linking & Libraries", topics: ["Static (.a) vs Dynamic (.so)", "Symbol resolution", "LD_PRELOAD", "Version scripts"] },
            { level: 7, title: "Memory Barriers & Atomic C", topics: ["C11 Atomics", "Memory Ordering", "Compare and Swap", "Spinlocks"] },
            { level: 8, title: "Branch Prediction Tuning", topics: ["Likely/Unlikely macros", "Pipeline stalls", "Branchless programming", "Speculative execution"] },
            { level: 9, title: "Instruction Level Parallelism", topics: ["Pipeline stages", "Superscalar execution", "Data hazards", "Loop unrolling"] },
            { level: 10, title: "Prefetching Strategies", topics: ["Software prefetch", "Hardware prefetchers", "Linked list traversal", "Cache pollution"] }
        ]
    },
    {
        id: "c-safety",
        module: "Debugging, Safety & Undefined Behavior",
        description: "Write robust C code and avoid common pitfalls.",
        levels: [
            { level: 1, title: "The Trap of Undefined Behavior", topics: ["Signed overflow", "Sequence points", "Strict aliasing", "Uninitialized memory"] },
            { level: 2, title: "Assertions & Defensive Coding", topics: ["Static assertions", "Runtime checks", "Invariant maintenance", "Fail-fast"] },
            { level: 3, title: "Debugging with GDB", topics: ["Breakpoints", "Watchpoints", "Backtraces", "Core dumps"] },
            { level: 4, title: "Valgrind & Memory Safety", topics: ["Memcheck", "Helgrind", "Use-after-free", "Memory leaks"] },
            { level: 5, title: "Secure C Patterns", topics: ["ASLR & DEP", "Stack Canaries", "Safe String Libs", "Integer Overflow Checks"] },
            { level: 6, title: "Numerical Safety & Overflow", topics: ["Floating point issues", "Precision loss", "NaN/Inf checks", "Safe math wrappers"] },
            { level: 7, title: "Static Analysis Tools", topics: ["Cppcheck", "Clang Static Analyzer", "False positives", "Code coverage"] },
            { level: 8, title: "Fuzzing C Code", topics: ["AFL/LibFuzzer", "Input generation", "Crash analysis", "Edge case discovery"] },
            { level: 9, title: "MISRA C Standards", topics: ["Safety critical rules", "Compliance", "Deviation", "Cert C"] },
            { level: 10, title: "Hardening the Build Stack", topics: ["Compiler flags (-D_FORTIFY_SOURCE)", "Relro", "Stack protection", "Sanitizers"] }
        ]
    },
    {
        id: "c-embedded",
        module: "Embedded C & Hardware Interfacing",
        description: "Control hardware directly with C.",
        levels: [
            { level: 1, title: "The Volatile Keyword", topics: ["Memory mapping", "Optimization prevention", "ISR shared data", "Side effects"] },
            { level: 2, title: "Interrupt Service Routines", topics: ["Context saving", "Latency", "Nested interrupts", "Priority"] },
            { level: 3, title: "Bit-masking for Hardware", topics: ["Register manipulation", "Clear/Set/Toggle", "Bit fields caution", "Atomic access"] },
            { level: 4, title: "Memory Mapping & Linker", topics: ["Linker scripts (.ld)", "Section placement", "Memory regions", "Bootloaders"] },
            { level: 5, title: "Endianness & Portability", topics: ["Network byte order", "Data serialization", "Bitfield layout", "Type sizes"] },
            { level: 6, title: "UART, I2C, and SPI", topics: ["Serial communication", "Bus protocols", "Master/Slave", "Timing diagrams"] },
            { level: 7, title: "DMA Controllers", topics: ["Burst transfer", "Bus arbitration", "Zero-copy", "Memory coherence"] },
            { level: 8, title: "Real-Time OS (RTOS)", topics: ["Task scheduling", "Preemption", "Priority Inversion", "Inter-task COM"] },
            { level: 9, title: "Watchdog Timers", topics: ["System reset", "Kick logic", "Safety timeouts", "Hardware monitoring"] },
            { level: 10, title: "Low Power Optimization", topics: ["Sleep modes", "Clock gating", "Peripheral shutdown", "Wake-up sources"] }
        ]
    }
];
