export const javaBank = {
    // --- MODULE 1: JVM Architecture & Execution ---
    "java-jvm-level-1": [
        { id: "jj-l1-1", type: "multiple-choice", question: "What does `javac` produce?", options: ["Native machine code", ".class bytecode", ".exe file", "Assembly"], correctAnswer: 1 },
        { id: "jj-l1-2", type: "multiple-choice", question: "Does JVM run on hardware directly?", options: ["Yes", "No, on top of OS", "Yes, bare metal", "No, it's browser only"], correctAnswer: 1 },
        { id: "jj-l1-3", type: "multiple-choice", question: "Can a .class file run on any OS?", options: ["Yes, if JVM is installed", "No, needs recompiling", "Only on Windows", "Only on Linux"], correctAnswer: 0 },
        { id: "jj-l1-4", type: "coding", question: "Compile 'Main.java'.", starterCode: "javac Main.java" },
        { id: "jj-l1-5", type: "multiple-choice", question: "What interprets bytecode?", options: ["CPU", "JVM Execution Engine", "OS Kernel", "RAM"], correctAnswer: 1 }
    ],
    "java-jvm-level-2": [
        { id: "jj-l2-1", type: "multiple-choice", question: "Difference between JDK and JRE?", options: ["JDK has tools (compiler), JRE is runtime", "Same thing", "JRE creates code", "JDK is for users"], correctAnswer: 0 },
        { id: "jj-l2-2", type: "multiple-choice", question: "Which contains the JVM?", options: ["JDK only", "JRE only", "Both", "Neither"], correctAnswer: 2 },
        { id: "jj-l2-3", type: "multiple-choice", question: "What is JNI?", options: ["Java Native Interface", "Java Network Interface", "Java New Instance", "None"], correctAnswer: 0 },
        { id: "jj-l2-4", type: "coding", question: "Command to RUN a compiled class (Main).", starterCode: "java Main" },
        { id: "jj-l2-5", type: "multiple-choice", question: "Is Java purely interpreted?", options: ["Yes", "No, Mixed (Interpreted + JIT)", "No, compiled only", "Transpiled"], correctAnswer: 1 }
    ],
    "java-jvm-level-3": [
        { id: "jj-l3-1", type: "multiple-choice", question: "First Step of Class Loading?", options: ["Loading", "Linking", "Initializing", "Running"], correctAnswer: 0 },
        { id: "jj-l3-2", type: "multiple-choice", question: "Which loader loads core Java classes (String, etc.)?", options: ["Bootstrap ClassLoader", "Extension ClassLoader", "App ClassLoader", "System Loader"], correctAnswer: 0 },
        { id: "jj-l3-3", type: "multiple-choice", question: "What happens if a class is not found?", options: ["ClassNotFoundException", "NullPointerException", "Segfault", "Nothing"], correctAnswer: 0 },
        { id: "jj-l3-4", type: "coding", question: "Get class loader of String.", starterCode: "String.class.getClassLoader()" },
        { id: "jj-l3-5", type: "multiple-choice", question: "Can you define custom ClassLoaders?", options: ["Yes", "No", "Only Oracle can", "Deprecated"], correctAnswer: 0 }
    ],
    "java-jvm-level-4": [
        { id: "jj-l4-1", type: "multiple-choice", question: "Where are Class static variables stored (Java 8+)?", options: ["Heap (Metaspace)", "Stack", "PC Register", "Native Stack"], correctAnswer: 0 },
        { id: "jj-l4-2", type: "multiple-choice", question: "What does the PC Register hold?", options: ["Current instruction address", "Heap address", "Object reference", "GC roots"], correctAnswer: 0 },
        { id: "jj-l4-3", type: "multiple-choice", question: "Is the Stack shared between threads?", options: ["No, thread-local", "Yes", "Sometimes", "Only for static methods"], correctAnswer: 0 },
        { id: "jj-l4-4", type: "coding", question: "Trigger StackOverflowError.", starterCode: "def rec() { rec(); }" },
        { id: "jj-l4-5", type: "multiple-choice", question: "Where are objects allocated?", options: ["Heap", "Stack", "registers", "Disk"], correctAnswer: 0 }
    ],
    "java-jvm-level-5": [
        { id: "jj-l5-1", type: "multiple-choice", question: "What is inside a Stack Frame?", options: ["Local vars, Operand Stack, Constant Pool Ref", "Object data", "Code text", "Comments"], correctAnswer: 0 },
        { id: "jj-l5-2", type: "multiple-choice", question: "How does 'return' work in bytecode?", options: ["Pops frame from stack", "Deletes object", "Calls GC", "Stops JVM"], correctAnswer: 0 },
        { id: "jj-l5-3", type: "coding", question: "Variable slot calculation: double takes how many slots?", starterCode: "// 2 slots (64 bit)" },
        { id: "jj-l5-4", type: "multiple-choice", question: "Are exceptions pushed to the stack?", options: ["Yes (Operand Stack)", "No", "Heap only", "Different stack"], correctAnswer: 0 },
        { id: "jj-l5-5", type: "multiple-choice", question: "Max stack depth is limited by?", options: ["-Xss flag", "-Xmx flag", "RAM size", "Infinite"], correctAnswer: 0 }
    ],
    "java-jvm-level-6": [
        { id: "jj-l6-1", type: "multiple-choice", question: "What is a TLAB?", options: ["Thread Local Allocation Buffer", "Thread Lock API", "Type Length AB", "None"], correctAnswer: 0 },
        { id: "jj-l6-2", type: "multiple-choice", question: "Why TLAB?", options: ["Fast allocation without locks", "Save memory", "Prevent GC", "Encryption"], correctAnswer: 0 },
        { id: "jj-l6-3", type: "multiple-choice", question: "Where do large objects start?", options: ["Often Old/Tenured Gen directly", "Eden", "Stack", "Survivor"], correctAnswer: 0 },
        { id: "jj-l6-4", type: "coding", question: "Allocate large array.", starterCode: "new byte[1024*1024*10]" },
        { id: "jj-l6-5", type: "multiple-choice", question: "What happens if Eden is full?", options: ["Minor GC", "Major GC", "Crash", "Expansion"], correctAnswer: 0 }
    ],
    "java-jvm-level-7": [
        { id: "jj-l7-1", type: "multiple-choice", question: "What triggers a Major GC?", options: ["Old Gen Full", "Eden Full", "Thread Start", "Timer"], correctAnswer: 0 },
        { id: "jj-l7-2", type: "multiple-choice", question: "What does 'Stop-The-World' mean?", options: ["App threads pause", "JVM shuts down", "Network stops", "Debugging pause"], correctAnswer: 0 },
        { id: "jj-l7-3", type: "multiple-choice", question: "What defines a GC Root?", options: ["Stack references, Static vars, JNI refs", "All objects", "Nulls", "Files"], correctAnswer: 0 },
        { id: "jj-l7-4", type: "coding", question: "Hint JVM to run GC.", starterCode: "System.gc()" },
        { id: "jj-l7-5", type: "multiple-choice", question: "Is System.gc() guaranteed?", options: ["No", "Yes", "Usually", "Always"], correctAnswer: 0 }
    ],
    "java-jvm-level-8": [
        { id: "jj-l8-1", type: "multiple-choice", question: "What is C1 and C2?", options: ["Client/Server JIT Compilers", "Memory Regions", "Threads", "Versions"], correctAnswer: 0 },
        { id: "jj-l8-2", type: "multiple-choice", question: "What is OSR (On-Stack Replacement)?", options: ["Compiling a loop while it runs", "Swapping stack frames", "Replacing error handler", "None"], correctAnswer: 0 },
        { id: "jj-l8-3", type: "multiple-choice", question: "HotSpot optimization assumption?", options: ["Most code is not executed", "Most classes are hot", "Memory is infinite", "Single thread"], correctAnswer: 0 },
        { id: "jj-l8-4", type: "coding", question: "Write a loop to trigger JIT (warmup).", starterCode: "for(int i=0; i<10000; i++) { method(); }" },
        { id: "jj-l8-5", type: "multiple-choice", question: "Can JIT de-optimize?", options: ["Yes", "No", "Only repeatedly", "Never"], correctAnswer: 0 }
    ],
    "java-jvm-level-9": [
        { id: "jj-l9-1", type: "multiple-choice", question: "Flag to set Max Heap Size?", options: ["-Xmx", "-Xms", "-Stack", "-Heap"], correctAnswer: 0 },
        { id: "jj-l9-2", type: "multiple-choice", question: "Flag to print GC details?", options: ["-XX:+PrintGCDetails", "-verbose:gc", "Both", "None"], correctAnswer: 2 },
        { id: "jj-l9-3", type: "multiple-choice", question: "Default GC in Java 8?", options: ["Parallel GC", "G1", "Serial", "ZGC"], correctAnswer: 0 },
        { id: "jj-l9-4", type: "coding", question: "Set heap to 512MB.", starterCode: "java -Xmx512m Main" },
        { id: "jj-l9-5", type: "multiple-choice", question: "What is Metaspace?", options: ["Native memory for Class Metadata", "Old Gen", "PermGen replacement", "A and C"], correctAnswer: 3 }
    ],

    // --- MODULE 2: Core Java ---
    "java-core-level-1": [
        { id: "jc1-1", type: "multiple-choice", question: "Int size in Java?", options: ["32 bit", "64 bit", "16 bit", "8 bit"], correctAnswer: 0 },
        { id: "jc1-2", type: "multiple-choice", question: "Are strings mutable?", options: ["No", "Yes", "Sometimes", "Only new String()"], correctAnswer: 0 },
        { id: "jc1-3", type: "coding", question: "Create integer reference.", starterCode: "Integer x = 10;" },
        { id: "jc1-4", type: "multiple-choice", question: "== vs .equals()?", options: ["Ref vs Content", "Content vs Ref", "Same", "Unknown"], correctAnswer: 0 },
        { id: "jc1-5", type: "multiple-choice", question: "Default value of int?", options: ["0", "null", "1", "garbage"], correctAnswer: 0 }
    ],

    // --- MODULE 3: OOP ---
    "java-oop-level-1": [
        { id: "jop-1", type: "multiple-choice", question: "What is a Class?", options: ["Blueprint", "Object", "Function", "Variable"], correctAnswer: 0 },
        { id: "jop-2", type: "multiple-choice", question: "Inheritance keyword?", options: ["extends", "inherits", ":", "implements"], correctAnswer: 0 },
        { id: "jop-3", type: "coding", question: "Define class Animal.", starterCode: "class Animal {}" },
        { id: "jop-4", type: "multiple-choice", question: "Can you inherit multiple classes?", options: ["No", "Yes", "Only interfaces", "Yes in Java 8"], correctAnswer: 0 },
        { id: "jop-5", type: "multiple-choice", question: "What is 'super'?", options: ["Ref to parent", "Ref to current", "Global", "Root"], correctAnswer: 0 }
    ],

    // --- MODULE 4: Collections ---
    "java-collections-level-1": [
        { id: "jcol-1", type: "multiple-choice", question: "Which allows duplicates?", options: ["List", "Set", "Map Keys", "None"], correctAnswer: 0 },
        { id: "jcol-2", type: "multiple-choice", question: "Map stores data as?", options: ["Key-Value pairs", "Index-Value", "Arrays", "Trees"], correctAnswer: 0 },
        { id: "jcol-3", type: "coding", question: "Create an ArrayList.", starterCode: "List<String> list = new ArrayList<>();" },
        { id: "jcol-4", type: "multiple-choice", question: "Fastest for lookup?", options: ["HashSet", "ArrayList", "LinkedList", "Vector"], correctAnswer: 0 },
        { id: "jcol-5", type: "multiple-choice", question: "LIFO data structure?", options: ["Stack", "Queue", "Set", "List"], correctAnswer: 0 }
    ],

    // --- MODULE 5: Concurrency ---
    "java-concurrency-level-1": [
        { id: "jconc-1", type: "multiple-choice", question: "Interface to run code in thread?", options: ["Runnable", "Callable", "Threadable", "Exec"], correctAnswer: 0 },
        { id: "jconc-2", type: "multiple-choice", question: "Keyword to prevent race conditions?", options: ["synchronized", "locked", "atomic", "safe"], correctAnswer: 0 },
        { id: "jconc-3", type: "coding", question: "Start a thread.", starterCode: "new Thread(runnable).start();" },
        { id: "jconc-4", type: "multiple-choice", question: "Newer alternative to synchronized?", options: ["ReentrantLock", "SpinLock", "Mutex", "Semaphore"], correctAnswer: 0 },
        { id: "jconc-5", type: "multiple-choice", question: "Wait vs Sleep?", options: ["Wait releases lock, Sleep doesn't", "Sleep releases lock", "Same", "Wait is static"], correctAnswer: 0 }
    ],

    // --- MODULE 6: System Design ---
    "java-sys-design-level-1": [
        { id: "jsd-1", type: "multiple-choice", question: "Which is used for non-blocking I/O?", options: ["NIO", "IO", "Stream", "Reader"], correctAnswer: 0 },
        { id: "jsd-2", type: "multiple-choice", question: "Mechanism to save object state?", options: ["Serialization", "Parsing", "Stringify", "Encoding"], correctAnswer: 0 },
        { id: "jsd-3", type: "coding", question: "Mark class as Serializable.", starterCode: "implements Serializable" },
        { id: "jsd-4", type: "multiple-choice", question: "What is a Singleton?", options: ["One instance per JVM", "One per thread", "Static class", "Final class"], correctAnswer: 0 },
        { id: "jsd-5", type: "multiple-choice", question: "Protocol for secure communication?", options: ["HTTPS/TLS", "HTTP", "FTP", "Telnet"], correctAnswer: 0 }
    ]
};
