export const cppBank = {
    // --- MODULE 1: The C++ Execution Model ---
    "cpp-exec-model-level-1": [
        {
            id: "ce1-1",
            type: "multiple-choice",
            question: "Which stage of the C++ build process handles #include and #define directives?",
            options: ["Linker", "Compiler", "Preprocessor", "Assembler"],
            correctAnswer: 2,
            difficulty: "easy",
            topic: "Build Pipeline"
        },
        {
            id: "ce1-2",
            type: "multiple-choice",
            question: "What is the output of the compiler?",
            options: ["Executable", "Object Code (.o/.obj)", "Assembly", "Source Code"],
            correctAnswer: 1,
            difficulty: "easy"
        },
        {
            id: "ce1-3",
            type: "multiple-choice",
            question: "Which component combines object files into an executable?",
            options: ["Linker", "Loader", "Compiler", "Editor"],
            correctAnswer: 0,
            difficulty: "easy"
        },
        {
            id: "ce1-4",
            type: "coding",
            question: "Write a main function that returns 0.",
            starterCode: "int main() {\n    return 0;\n}"
        },
        {
            id: "ce1-5",
            type: "multiple-choice",
            question: "Where are local variables stored?",
            options: ["Stack", "Heap", "Data Segment", "Register"],
            correctAnswer: 0
        }
    ],

    // --- MODULE 2: Memory Mastery ---
    "cpp-memory-level-1": [
        {
            id: "cm1-1",
            type: "multiple-choice",
            question: "Which of these acts as a 'contract' that the variable will likely never be NULL?",
            options: ["int* p", "int& r", "void* v", "int** pp"],
            correctAnswer: 1,
            difficulty: "easy",
            topic: "References"
        },
        {
            id: "cm1-2",
            type: "multiple-choice",
            question: "Operator to get the address of a variable?",
            options: ["*", "&", "->", "."],
            correctAnswer: 1
        },
        {
            id: "cm1-3",
            type: "multiple-choice",
            question: "What is a segmentation fault?",
            options: ["Accessing invalid memory", "Compilation error", "Division by zero", "Wrong syntax"],
            correctAnswer: 0
        },
        {
            id: "cm1-4",
            type: "coding",
            question: "Declare a pointer to an integer `x`.",
            starterCode: "int x = 10;\nint* ptr = &x;"
        },
        {
            id: "cm1-5",
            type: "multiple-choice",
            question: "What invokes undefined behavior?",
            options: ["Dereferencing NULL", "Throwing exception", " Returning 0", "Using a reference"],
            correctAnswer: 0
        }
    ],

    // --- MODULE 3: OOP ---
    "cpp-oop-level-1": [
        { id: "co1-1", type: "multiple-choice", question: "Default access modifier in a class?", options: ["private", "public", "protected", "internal"], correctAnswer: 0 },
        { id: "co1-2", type: "multiple-choice", question: "Function called when object is destroyed?", options: ["Destructor", "Finalizer", "Killer", "End"], correctAnswer: 0 },
        { id: "co1-3", type: "coding", question: "Define a class named 'Hero'.", starterCode: "class Hero {\n};" },
        { id: "co1-4", type: "multiple-choice", question: "What is polymorphism?", options: ["One interface, multiple implementations", "Multiple inheritance", "Data hiding", "Copying objects"], correctAnswer: 0 },
        { id: "co1-5", type: "multiple-choice", question: "Keyword for virtual function?", options: ["virtual", "abstract", "override", "poly"], correctAnswer: 0 }
    ],

    // --- MODULE 4: STL ---
    "cpp-stl-level-1": [
        { id: "cs1-1", type: "multiple-choice", question: "Which container is a dynamic array?", options: ["std::vector", "std::list", "std::map", "std::array"], correctAnswer: 0 },
        { id: "cs1-2", type: "multiple-choice", question: "Complexity of accessing vector element by index?", options: ["O(1)", "O(n)", "O(log n)", "O(1) amortized"], correctAnswer: 0 },
        { id: "cs1-3", type: "coding", question: "Include vector header.", starterCode: "#include <vector>" },
        { id: "cs1-4", type: "multiple-choice", question: "Container meant for Key-Value pairs?", options: ["std::map", "std::vector", "std::set", "std::stack"], correctAnswer: 0 },
        { id: "cs1-5", type: "multiple-choice", question: "What does `push_back` do?", options: ["Adds element to end", "Adds to front", "Removes element", "Sorts"], correctAnswer: 0 }
    ],

    // --- MODULE 5: Concurrency ---
    "cpp-concurrency-level-1": [
        { id: "cc1-1", type: "multiple-choice", question: "Header for threading?", options: ["<thread>", "<pthread>", "<process>", "<async>"], correctAnswer: 0 },
        { id: "cc1-2", type: "multiple-choice", question: "Object used to prevent data races?", options: ["std::mutex", "std::lock", "std::key", "std::sem"], correctAnswer: 0 },
        { id: "cc1-3", type: "coding", question: "Create a thread t1.", starterCode: "std::thread t1(func);" },
        { id: "cc1-4", type: "multiple-choice", question: "What is a deadlock?", options: ["Waiting indefinitely for resources", "Thread termination", "Fast execution", "Memory leak"], correctAnswer: 0 },
        { id: "cc1-5", type: "multiple-choice", question: "std::async returns what?", options: ["std::future", "std::thread", "void", "std::promise"], correctAnswer: 0 }
    ],

    // --- MODULE 6: Algorithms ---
    "cpp-algo-level-1": [
        { id: "ca1-1", type: "multiple-choice", question: "Complexity of Binary Search?", options: ["O(log n)", "O(n)", "O(n log n)", "O(1)"], correctAnswer: 0 },
        { id: "ca1-2", type: "multiple-choice", question: "std::sort usually uses?", options: ["Introsort (Quick/Heap/Insert)", "Bubble Sort", "Merge Sort only", "Selection Sort"], correctAnswer: 0 },
        { id: "ca1-3", type: "coding", question: "Swap two values.", starterCode: "std::swap(a, b);" },
        { id: "ca1-4", type: "multiple-choice", question: "Container for Last-In First-Out?", options: ["Stack", "Queue", "Vector", "List"], correctAnswer: 0 },
        { id: "ca1-5", type: "multiple-choice", question: "Best case sort time?", options: ["O(n log n)", "O(n)", "O(n^2)", "O(log n)"], correctAnswer: 0 }
    ]
};
