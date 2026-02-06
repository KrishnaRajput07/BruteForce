export const cBank = {
    // --- MODULE 1: C Memory Model & Pointers ---
    "c-memory-level-1": [
        { id: "cm1-1", type: "multiple-choice", question: "What is the size of a pointer on a 64-bit system?", options: ["4 bytes", "8 bytes", "2 bytes", "Depends on struct"], correctAnswer: 1 },
        { id: "cm1-2", type: "multiple-choice", question: "Output of `printf(\"%d\", sizeof(char))`?", options: ["1", "2", "4", "8"], correctAnswer: 0 },
        { id: "cm1-3", type: "coding", question: "Declare a pointer to an integer.", starterCode: "int* ptr;" },
        { id: "cm1-4", type: "multiple-choice", question: "What does `malloc` return?", options: ["int", "void*", "null", "char*"], correctAnswer: 1 },
        { id: "cm1-5", type: "multiple-choice", question: "Operator to access member of struct pointer?", options: [".", "->", "&", "*"], correctAnswer: 1 }
    ],

    // --- MODULE 2: Advanced C ---
    "c-advanced-level-1": [
        { id: "ca1-1", type: "multiple-choice", question: "What is a file descriptor?", options: ["Pointer to file", "Integer handle", "String path", "Struct"], correctAnswer: 1 },
        { id: "ca1-2", type: "multiple-choice", question: "Header for `fork()`?", options: ["<unistd.h>", "<stdlib.h>", "<stdio.h>", "<process.h>"], correctAnswer: 0 },
        { id: "ca1-3", type: "coding", question: "Open a file 'test.txt' for reading.", starterCode: "FILE* f = fopen(\"test.txt\", \"r\");" },
        { id: "ca1-4", type: "multiple-choice", question: "What does `size_t` represent?", options: ["Unsigned integer size", "Signed int", "Long", "Void"], correctAnswer: 0 },
        { id: "ca1-5", type: "multiple-choice", question: "Macro to check if NDEBUG is set?", options: ["#ifdef", "#ifndef", "#if defined", "All of above"], correctAnswer: 3 }
    ],

    // --- MODULE 3: Optimization ---
    "c-optimization-level-1": [
        { id: "co1-1", type: "multiple-choice", question: "Which bitwise operator sets a bit?", options: ["&", "|", "^", "~"], correctAnswer: 1 },
        { id: "co1-2", type: "multiple-choice", question: "What is 'inline' used for?", options: ["Suggestion to embed code", "Loop unrolling", "Macro definition", "Formatting"], correctAnswer: 0 },
        { id: "co1-3", type: "coding", question: "Left shift x by 2.", starterCode: "x << 2;" },
        { id: "co1-4", type: "multiple-choice", question: "Benefit of SIMD?", options: ["Single Instruction Multiple Data", "Simple Data", "Serial Execution", "Slow Memory"], correctAnswer: 0 },
        { id: "co1-5", type: "multiple-choice", question: "Keyword to hint variable is heavily used?", options: ["volatile", "register", "static", "auto"], correctAnswer: 1 }
    ],

    // --- MODULE 4: Safety ---
    "c-safety-level-1": [
        { id: "cs1-1", type: "multiple-choice", question: "What causes a buffer overflow?", options: ["Writing past array bounds", "Reading null", "Division by zero", "Integer overflow"], correctAnswer: 0 },
        { id: "cs1-2", type: "multiple-choice", question: "Tool to detect memory leaks?", options: ["Valgrind", "GCC", "GDB", "Make"], correctAnswer: 0 },
        { id: "cs1-3", type: "coding", question: "Assert that ptr is not NULL.", starterCode: "assert(ptr != NULL);" },
        { id: "cs1-4", type: "multiple-choice", question: "What is Undefined Behavior?", options: ["Program crashes", "Anything can happen", "Returns 0", "Compiler error"], correctAnswer: 1 },
        { id: "cs1-5", type: "multiple-choice", question: "Safe version of strcpy?", options: ["strncpy", "strcpy_s", "strlcpy", "All of above"], correctAnswer: 3 }
    ],

    // --- MODULE 5: Embedded ---
    "c-embedded-level-1": [
        { id: "ce1-1", type: "multiple-choice", question: "Keyword for hardware registers?", options: ["volatile", "const", "static", "register"], correctAnswer: 0 },
        { id: "ce1-2", type: "multiple-choice", question: "What is an ISR?", options: ["Interrupt Service Routine", "Input Service", "Internal Stack", "Integer Set"], correctAnswer: 0 },
        { id: "ce1-3", type: "coding", question: "Set bit 3 of PORTA.", starterCode: "PORTA |= (1 << 3);" },
        { id: "ce1-4", type: "multiple-choice", question: "What is Little Endian?", options: ["LSB at lowest address", "MSB at lowest address", "Big First", "None"], correctAnswer: 0 },
        { id: "ce1-5", type: "multiple-choice", question: "Standard for communication?", options: ["I2C", "HTML", "JSON", "XML"], correctAnswer: 0 }
    ]
};
