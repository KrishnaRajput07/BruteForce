export const pythonBank = {
    // --- MODULE 1: Python Core & Internals ---

    // Level 1: Variables, Types, & Mutability
    "py-mod-1-level-1": [
        { id: "pc-l1-1", type: "multiple-choice", question: "Which of these is NOT a built-in mutable type in Python?", options: ["List", "Dictionary", "Tuple", "Set"], correctAnswer: 2 },
        { id: "pc-l1-2", type: "multiple-choice", question: "What is the result of `type(1)` vs `type(1.0)`?", options: ["Same", "int vs float", "number vs double", "Integer vs Float"], correctAnswer: 1 },
        { id: "pc-l1-3", type: "multiple-choice", question: "How do you check the memory address of a variable?", options: ["addr(x)", "id(x)", "loc(x)", "mem(x)"], correctAnswer: 1 },
        { id: "pc-l1-4", type: "coding", question: "Create a variable `pi` with value 3.14159.", starterCode: "# Define pi here\n" },
        { id: "pc-l1-5", type: "multiple-choice", question: "What happens if you assign a new value to a string variable?", options: ["String is modified in place", "New string object is created", "Error", "Pointer update only"], correctAnswer: 1 }
    ],

    // Level 2: Control Flow Mastery
    "py-mod-1-level-2": [
        { id: "pc-l2-1", type: "multiple-choice", question: "What does `pass` statement do?", options: ["Terminates loop", "Skips iteration", "Null operation (does nothing)", "Returns None"], correctAnswer: 2 },
        { id: "pc-l2-2", type: "multiple-choice", question: "Which keyword is used for 'else if' logic?", options: ["else if", "elseif", "elif", "case"], correctAnswer: 2 },
        { id: "pc-l2-3", type: "coding", question: "Write a for loop that prints numbers 0 to 4.", starterCode: "for i in range(5):\n    print(i)" },
        { id: "pc-l2-4", type: "multiple-choice", question: "What is the output of `bool([])`?", options: ["True", "False", "Error", "None"], correctAnswer: 1 },
        { id: "pc-l2-5", type: "multiple-choice", question: "What does `break` do in a nested loop?", options: ["Breaks all loops", "Breaks innermost loop", "Pauses execution", "Skips to next iteration"], correctAnswer: 1 }
    ],

    // Level 3: Functions & Scope
    "py-mod-1-level-3": [
        { id: "pc-l3-1", type: "multiple-choice", question: "What is the LEGB rule?", options: ["List, Enumerate, Global, Built-in", "Local, Enclosing, Global, Built-in", "Loop, Else, Global, Break", "Local, Exterior, Grab, Bind"], correctAnswer: 1 },
        { id: "pc-l3-2", type: "multiple-choice", question: "How do you define a default argument value?", options: ["def f(x=1):", "def f(x:1):", "def f(x==1):", "def f(x) default 1"], correctAnswer: 0 },
        { id: "pc-l3-3", type: "coding", question: "Write a function `add` that returns sum of a and b.", starterCode: "def add(a, b):\n    return a + b" },
        { id: "pc-l3-4", type: "multiple-choice", question: "What keyword modifies a global variable inside a function?", options: ["static", "extern", "global", "nonlocal"], correctAnswer: 2 },
        { id: "pc-l3-5", type: "multiple-choice", question: "What does a function return if no return statement is found?", options: ["0", "False", "None", "Error"], correctAnswer: 2 }
    ],

    // Level 4: Memory Model Basics (References)
    "py-mod-1-level-4": [
        { id: "pc-l4-1", type: "multiple-choice", question: "If `a = [1]; b = a`, what happens if you append to `b`?", options: ["a stays same", "a also changes", "Error", "b copies a first"], correctAnswer: 1 },
        { id: "pc-l4-2", type: "multiple-choice", question: "What is reference counting?", options: ["Counting list items", "Tracking variable references for GC", "Number of imports", "Line numbering"], correctAnswer: 1 },
        { id: "pc-l4-3", type: "multiple-choice", question: "Is Python pass-by-value or pass-by-reference?", options: ["Pass by Value", "Pass by Reference", "Pass by Object Reference (Assignment)", "Pass by Pointer"], correctAnswer: 2 },
        { id: "pc-l4-4", type: "coding", question: "Demonstrate aliasing by assigning list `x` to `y`.", starterCode: "x = [1, 2]\n# Assign y to x here" },
        { id: "pc-l4-5", type: "multiple-choice", question: "Does `id(a) == id(b)` imply `a is b`?", options: ["Always", "Never", "Only for ints", "Only for strings"], correctAnswer: 0 }
    ],

    // Level 5: List Comprehensions & Generators
    "py-mod-1-level-5": [
        { id: "pc-l5-1", type: "multiple-choice", question: "Syntax for list comprehension?", options: ["{x for x in s}", "[x for x in s]", "(x for x in s)", "list(x in s)"], correctAnswer: 1 },
        { id: "pc-l5-2", type: "multiple-choice", question: "Which uses less memory?", options: ["List of 1M items", "Generator of 1M items", "Tuple of 1M items", "Set of 1M items"], correctAnswer: 1 },
        { id: "pc-l5-3", type: "coding", question: "Create a list of squares for numbers 0-9.", starterCode: "squares = [x**2 for x in range(10)]" },
        { id: "pc-l5-4", type: "multiple-choice", question: "What produces a generator?", options: ["[] brackets", "{} brackets", "() brackets", "<> brackets"], correctAnswer: 2 },
        { id: "pc-l5-5", type: "multiple-choice", question: "Can you index a generator (e.g. gen[0])?", options: ["Yes", "No", "Only if small", "Yes with casting"], correctAnswer: 1 }
    ],

    // Level 6: Error Handling
    "py-mod-1-level-6": [
        { id: "pc-l6-1", type: "multiple-choice", question: "Which block executes regardless of errors?", options: ["else", "catch", "finally", "always"], correctAnswer: 2 },
        { id: "pc-l6-2", type: "multiple-choice", question: "How to raise an exception manually?", options: ["throw", "raise", "error", "exception"], correctAnswer: 1 },
        { id: "pc-l6-3", type: "coding", question: "Catch a ValueError.", starterCode: "try:\n    int('a')\nexcept ValueError:\n    pass" },
        { id: "pc-l6-4", type: "multiple-choice", question: "Can you have multiple `except` blocks?", options: ["Yes", "No", "Only 2", "Only with finally"], correctAnswer: 0 },
        { id: "pc-l6-5", type: "multiple-choice", question: "What is the base class for most user errors?", options: ["BaseException", "Exception", "Error", "Object"], correctAnswer: 1 }
    ],

    // Level 7: Modules & Packages
    "py-mod-1-level-7": [
        { id: "pc-l7-1", type: "multiple-choice", question: "What is `__name__` when run directly?", options: ["'__main__'", "'__init__'", "FileName", "None"], correctAnswer: 0 },
        { id: "pc-l7-2", type: "multiple-choice", question: "What file makes a directory a package?", options: ["package.py", "__init__.py", "main.py", "mod.py"], correctAnswer: 1 },
        { id: "pc-l7-3", type: "multiple-choice", question: "How to import `sin` from `math` as `s`?", options: ["import math.sin as s", "from math import sin as s", "using math.sin as s", "require math.sin"], correctAnswer: 1 },
        { id: "pc-l7-4", type: "coding", question: "Import sys module.", starterCode: "import sys" },
        { id: "pc-l7-5", type: "multiple-choice", question: "Where does Python look for imports?", options: ["sys.path", "sys.modules", "os.path", "env.path"], correctAnswer: 0 }
    ],

    // Level 8: File I/O & Streams
    "py-mod-1-level-8": [
        { id: "pc-l8-1", type: "multiple-choice", question: "Best way to open files?", options: ["open()", "with open() as f:", "file.open()", "new File()"], correctAnswer: 1 },
        { id: "pc-l8-2", type: "multiple-choice", question: "Default mode for open()?", options: ["'w'", "'rb'", "'r'", "'a'"], correctAnswer: 2 },
        { id: "pc-l8-3", type: "coding", question: "Read all contents of 'data.txt'.", starterCode: "with open('data.txt') as f:\n    content = f.read()" },
        { id: "pc-l8-4", type: "multiple-choice", question: "What happens if you open non-existent file in 'w' mode?", options: ["Error", "Creates new file", "Returns None", "Crashes"], correctAnswer: 1 },
        { id: "pc-l8-5", type: "multiple-choice", question: "Difference between read() and readlines()?", options: ["No difference", "read() gets string, readlines() gets list", "read() is binary", "readlines() is faster"], correctAnswer: 1 }
    ],

    // Level 9: Internals Deep Dive (GIL, Bytecode)
    "py-mod-1-level-9": [
        { id: "pc-l9-1", type: "multiple-choice", question: "What prevents true parallelism in threads?", options: ["GIL (Global Interpreter Lock)", "GC", "OS Scheduler", "Memory Limit"], correctAnswer: 0 },
        { id: "pc-l9-2", type: "multiple-choice", question: "What creates .pyc files?", options: ["Linker", "Loader", "Compiler (to bytecode)", "Interpreter"], correctAnswer: 2 },
        { id: "pc-l9-3", type: "multiple-choice", question: "How to view bytecode of a function?", options: ["dis.dis()", "sys.byte()", "mod.view()", "print()"], correctAnswer: 0 },
        { id: "pc-l9-4", type: "coding", question: "Stub to prove understanding of GIL: usually CPU bound tasks don't benefit.", starterCode: "# GIL limits threads" },
        { id: "pc-l9-5", type: "multiple-choice", question: "Is Python compiled or interpreted?", options: ["Compiled only", "Interpreted only", "Compiled to bytecode, then interpreted", "Transpiled"], correctAnswer: 2 }
    ],

    // --- FALLBACKS / OTHER MODULES (To be expanded) ---
    "py-struct": [
        { id: "ps-1", question: "Time complexity of List access?", type: "multiple-choice", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], correctAnswer: 0 },
        { id: "ps-2", question: "Time complexity of dict lookup?", type: "multiple-choice", options: ["O(1) avg", "O(n)", "O(log n)", "O(n!)"], correctAnswer: 0 },
        { id: "ps-3", question: "Which is immutable?", type: "multiple-choice", options: ["List", "Tuple", "Dict", "Set"], correctAnswer: 1 },
        { id: "ps-4", question: "List append complexity?", type: "multiple-choice", options: ["O(1)", "O(n)", "O(k)", "O(0)"], correctAnswer: 0 },
        { id: "ps-5", question: "Data struct for FIFO?", type: "multiple-choice", options: ["Queue", "Stack", "Heap", "Tree"], correctAnswer: 0 }
    ],
    // Add placeholders if needed for others to prevent empty screens
    "py-oop": [
        { id: "po-1", question: "What is a Class?", type: "multiple-choice", options: ["Blueprint", "Object", "Function", "Variable"], correctAnswer: 0 },
        { id: "po-2", question: "Inheritance keyword?", type: "multiple-choice", options: ["extends", "inherits", "(Parent)", ": Parent"], correctAnswer: 2 },
        { id: "po-3", question: "What is self?", type: "multiple-choice", options: ["Global", "Instance ref", "Class value", "Static"], correctAnswer: 1 },
        { id: "po-4", question: "Private var syntax?", type: "multiple-choice", options: ["_var", "__var", "private var", "var!"], correctAnswer: 1 },
        { id: "po-5", question: "Polymorphism example?", type: "multiple-choice", options: ["Overriding", "Importing", "Looping", "Thinking"], correctAnswer: 0 }
    ],

    // Legacy fallback just in case
    "py-core": []
};
