export const studyNotes = {
        python: {
                "py-core": `
# Python Core & Internals

## Memory Management
Python uses a private heap containing all Python objects and data structures. The management of this private heap is ensured internally by the **Python Memory Manager**.

### Reference Counting
- Every object in Python has a reference count.
- When the reference count drops to zero, the memory is immediately freed.
- **Pros**: Real-time reclamation.
- **Cons**: Cannot handle cyclic references (e.g., A refers to B, B refers to A).

### Garbage Collection (GC)
- Python's GC handles cyclic references using a "Generational Garbage Collection" mechanism.
- Objects are classified into three generations (0, 1, 2).
- New objects go to Gen 0. If they survive a collection, they move to Gen 1, and so on.

## Mutable vs Immutable
- **Immutable**: int, float, bool, string, tuple, frozenset.
- **Mutable**: list, dict, set.
- *Key Concept*: Modifying a mutable object changes it in place. Modifying an immutable object creates a new object.

## Shallow vs Deep Copy
- **Assignment (\`=\`)**: Creates a new reference to the same object.
- **Shallow Copy (\`copy.copy()\`)**: Creates a new object, but inserts references into it to the objects found in the original.
- **Deep Copy (\`copy.deepcopy()\`)**: Creates a new object and recursively adds copies of nested objects.

## Dictionary Internals
- Python dictionaries are implemented using **Hash Tables**.
- **Collisions**: Handled using **Open Addressing** (specifically, a randomized probing sequence), not separate chaining (linked lists).
- **Complexity**: Average case O(1) for lookup, insert, delete. Worst case O(n).
- **Key Requirement**: Keys must be hashable (immutable).

## Tuples vs Lists
- **Lists**: Mutable, dynamic, larger memory overhead. Good for collections that change.
- **Tuples**: Immutable, static, smaller memory footprint. Good for fixed collections and dictionary keys.

## The Global Interpreter Lock (GIL)
- A mutex that protects access to Python objects, preventing multiple threads from executing Python bytecodes at once.
- **Impact**: CPU-bound multi-threaded programs may be slower than single-threaded ones.
- **Solution**: Use \`multiprocessing\` for CPU-heavy tasks; use \`threading\` for I/O-bound tasks.
`,
                "py-oop": `
# Object Oriented Programming in Python

## The \`__init__\` Method
- Acts as a constructor.
- It initializes the object's state.
- \`self\` represents the instance of the class.

## Inheritance & Composition
- **Inheritance**: "Is-a" relationship (e.g., Car is a Vehicle).
- **Composition**: "Has-a" relationship (e.g., Car has an Engine).
- **MRO (Method Resolution Order)**: Python uses the **C3 Linearization** algorithm to determine the order in which base classes are searched when executing a method. You can view it via \`ClassName.mro()\`.

## Magic Methods (Dunder Methods)
- \`__str__\`: Printable string representation (for users).
- \`__repr__\`: Official string representation (for developers/debugging).
- \`__len__\`: Defines behavior for \`len()\`.
- \`__add__\`: Defines behavior for \`+\`.
- \`__eq__\`: Defines behavior for \`==\`.

## Class vs Static Methods
- **Example Usage**:
\`\`\`python
class MyClass:
    @staticmethod
    def static_method():
        print("No self or cls needed")

    @classmethod
    def class_method(cls):
        print(f"Called from {cls}")
\`\`\`
- \`@staticmethod\`: Like a regular function but namespaced inside a class.
- \`@classmethod\`: Takes \`cls\` as first argument. Used for factory methods.

## Decorators
A design pattern that allows a user to add new functionality to an existing object without modifying its structure.
\`\`\`python
def my_decorator(func):
    def wrapper():
        print("Before call")
        func()
        print("After call")
    return wrapper
\`\`\`
`,
                "py-dsa-arrays": `
# DSA: Arrays & Strings

## List Implementation
- Python lists are **dynamic arrays** (similar to \`ArrayList\` in Java or \`std::vector\` in C++).
- **Amortized Time Complexity**:
  - Append: O(1)
  - Pop: O(1)
  - Insert/Delete at beginning: O(n) (requires shifting)

## Slicing
- Syntax: \`list[start:stop:step]\`
- Creates a **shallow copy** of the segment.
- Time Complexity: O(k) where k is the slice length.

## String Immutability
- Strings cannot be changed in place.
- Concatenating strings in a loop using \`+\` is O(n^2) because a new string is created each time.
- **Best Practice**: Use \`''.join(list_of_strings)\` for O(n).

## Common Patterns
- **Two Pointers**: Used for sorted arrays (e.g., Two Sum II) or reversing.
- **Sliding Window**: Used for subarray problems (e.g., Longest Substring Without Repeating Characters).
`
        },
        java: {
                "java-jvm": `
# Java JVM & Internals

## JIT (Just-In-Time) Compiler
- Converts bytecode into native machine code at runtime to improve performance.
- Identifies "hotspots" (frequently executed code) and optimizes them heavily.

## Memory Areas
1.  **Heap**: Stores objects and instance variables. Shared among all threads.
2.  **Stack**: Stores local variables and method call frames. One stack per thread.
3.  **Metaspace** (formerly PermGen): Stores class metadata, static variables.

## Garbage Collection
- **Mark and Sweep**: The basic algorithm. Marks live objects, sweeps dead ones.
- **Generational Hypothesis**: Most objects die young.
- **Eden Space**: Where new objects are allocated.
- **Survivor Spaces (S0, S1)**: Objects that survive GC in Eden move here.
- **Tenured (Old) Gen**: Long-lived objects.

## Class Loading
- **Bootstrap ClassLoader**: Loads core Java classes (rt.jar).
- **Extension ClassLoader**: Loads lib/ext.
- **Application ClassLoader**: Loads classpath files.
- **Delegation Model**: A class loader delegates the search to its parent before attempting to load the class itself.
`,
                "java-core": `
# Java Core Concepts

## Data Types
- **Primitives**: int (32-bit), long (64-bit), double, boolean, etc.Stored on the Stack.
- **Wrappers**: Integer, Long. Objects stored on the Heap.
- **Autoboxing/Unboxing**: Automatic conversion between primitives and wrappers.

## String Pool
- A special area in the Heap.
- \`String s1 = "Hello";\` checks pool. If exists, returns reference.
- \`String s2 = new String("Hello");\` forces creation of a new object in Heap (not pool).
- **Interning**: \`s2.intern()\` puts the string into the pool manually.

## Access Modifiers
- **Public**: Accessible everywhere.
- **Protected**: Accessible in same package + subclasses.
- **Default (no modifier)**: Accessible in same package only.
- **Private**: Accessible in same class only.

## The \`final\` Keyword
- **Variable**: Value cannot change (constant).
- **Method**: Cannot be overridden.
- **Class**: Cannot be inherited.
- **Note**: A \`final\` object reference means the *reference* cannot change, but the object's fields *can* be modified.

## Functional Interfaces & Lambdas (Java 8+)
- Interfaces with a single abstract method (e.g., \`Runnable\`, \`Callable\`, \`Comparator\`).
- Lambda Syntax: \`(params) -> expression\`
`,
                "java-sys-design": `
# System Design in Java

## Serialization
- **Serializable Interface**: Marker interface to allow an object's state to be saved.
- **transient**: Keyword to skip a variable during serialization (e.g., passwords).
- **serialVersionUID**: Used to verify that the sender and receiver of a serialized object have loaded classes for that object that are compatible.

## Threading
- **Extending Thread** vs **Implementing Runnable**.
- **synchronized**: Locks the object/method to ensure thread safety.
- **volatile**: Ensures value is read from main memory, not CPU cache.
- **ConcurrentHashMap**: A thread-safe map that uses bucket-level locking (segment locking) for higher performance compared to \`Hashtable\` (which locks the whole map).

## The Singleton Pattern (Thread Safe)
\`\`\`java
public class Singleton {
    private static volatile Singleton instance;
    private Singleton() {}

    public static Singleton getInstance() {
        if (instance == null) {
            synchronized (Singleton.class) {
                if (instance == null) {
                    instance = new Singleton();
                }
            }
        }
        return instance;
    }
}
\`\`\`
`
        },
        cpp: {
                "cpp-exec-model": `
# C++ Execution Model & Build Process

## The Build Pipeline
1.  **Preprocessing**: Handles directives starting with \`#\` (e.g., \`#include\`, \`#define\`). Removes comments, expands macros. Output is a "Translation Unit".
2.  **Compilation**: Converts the translation unit into assembly code (platform-specific).
3.  **Assembly**: Converts assembly code into machine code (object files \`.o\` or \`.obj\`).
4.  **Linking**: Combines object files and libraries into a final executable.

## Undefined Behavior (UB)
- Operations for which the C++ standard imposes no requirements (e.g., dereferencing a null pointer, signed integer overflow).
- **Consequence**: The compiler can do anything (crash, produce wrong results, optimize code away).

## Memory Model
- **Stack**: Automatic storage duration (local variables). Fast allocation/deallocation.
- **Heap**: Dynamic storage duration (new/delete). Requires manual management or smart pointers.
- **Static/Global**: Static storage duration. Initialized before \`main\` starts.
`,
                "cpp-memory": `
# C++ Memory Management & Pointers

## Pointers vs References
- **Pointer (\`int* p\`)**: Holds a memory address. Can be NULL. Can be reassigned. Requires dereferencing (\`*p\`).
- **Reference (\`int& r\`)**: An alias for an existing variable. Cannot be NULL. Cannot be reseated (reassigned to refer to another object). Syntactic sugar (used like a normal variable).

## Smart Pointers (Modern C++)
- **\`std::unique_ptr\`**: Exclusive ownership. Low overhead. Cannot be copied, only moved.
- **\`std::shared_ptr\`**: Shared ownership (reference counting).
- **\`std::weak_ptr\`**: Non-owning reference. Used to break reference cycles (e.g., in doubly linked lists).

## RAII (Resource Acquisition Is Initialization)
- A core C++ idiom.
- Resources (memory, file handles, locks) are acquired in the constructor and released in the destructor.
- Ensures leak-free code even if exceptions are thrown.

## Move Semantics (C++11)
- Allows transfer of resources from temporary objects (r-values) instead of copying them.
- **\`std::move\`**: Casts an object to an r-value reference.
`
        },
        javascript: {
                "js-engine": `
# JavaScript Engine & Runtime

## The Event Loop
JS is single-threaded (one call stack). To handle async operations (like API calls, timers), it uses the **Event Loop**.
1.  **Call Stack**: Executes synchronous code.
2.  **Web APIs**: Browser features (DOM, setTimeout, fetch) handle tasks in the background.
3.  **Callback Queue**: Completed tasks wait here.
4.  **Event Loop**: Checks if Stack is empty. If yes, pushes the first task from Queue to Stack.

## Execution Context
- **Global Execution Context**: Created when the script starts.
- **Function Execution Context**: Created when a function is called.
- Contains: \`this\` binding, Variable Environment, Scope Chain.

## Hoisting
- Variable and function declarations are moved to the top of their scope during the compile phase.
- \`var\` is initialized with \`undefined\`.
- \`let\` and \`const\` are hoisted but stay in the "Temporal Dead Zone" (TDZ) until the line of declaration is reached.

## Closures
- A function bundled together with references to its surrounding state (the lexical environment).
- Allows a function to access variables from an enclosing scope even after that scope has finished executing.
- **Use Case**: Data privacy, function factories.
`,
                "js-async": `
# Asynchronous JavaScript

## Promises
An object representing the eventual completion or failure of an asynchronous operation.
- States: **Pending**, **Fulfilled**, **Rejected**.
- Methods: \`.then()\`, \`.catch()\`, \`.finally()\`.

## Async / Await
- Syntactic sugar over Promises.
- \`async\` function: Always returns a Promise.
- \`await\`: Pauses execution of the \`async\` function until the Promise is resolved.
- **Error Handling**: Use \`try...catch\` blocks.

## Microtasks vs Macrotasks
- **Microtasks**: Promises, MutationObserver. (Higher priority - processed immediately after current script).
- **Macrotasks**: setTimeout, setInterval, I/O.
- **Order**: Stack -> All Microtasks -> One Macrotask -> All Microtasks...
`
        },
        c: {
                "c-basics": `
# C Language Basics

## Compilation Stages
Similar to C++, C goes through Preprocessing, Compilation, Assembly, and Linking.

## Data Types & Sizes
- \`char\`: 1 byte
- \`int\`: Usually 4 bytes (machine dependent)
- \`float\`: 4 bytes
- \`double\`: 8 bytes
- **Architecture check**: \`sizeof(int)\` helps determine if you are on a 16-bit, 32-bit, or 64-bit system (though usually 4 bytes on 32/64).

## Input/Output
- \`printf\`: Formatted output to stdout.
- \`scanf\`: Formatted input from stdin.
- **Format Specifiers**: \`%d\` (int), \`%f\` (float), \`%c\` (char), \`%s\` (string), \`%p\` (pointer).

## Structs vs Unions
- **Struct**: Allocates memory for ALL members. Size >= sum of member sizes (padding involved).
- **Union**: Allocates memory for the LARGEST member. All members share the same memory space. Only one member can be active at a time.
`,
                "c-memory": `
# Pointers & Memory in C

## Dynamic Memory Allocation
- **\`malloc(size_t size)\`**: Allocates raw memory on the heap. Returns \`void*\`. Contains garbage values.
- **\`calloc(size_t n, size_t size)\`**: Allocates memory and initializes it to zero.
- **\`free(void* ptr)\`**: Deallocates memory. Failing to do this causes **Memory Leaks**.

## Common Pointer Errors
- **Dangling Pointer**: Pointing to memory that has been freed.
- **Wild Pointer**: Uninitialized pointer (points to random address).
- **Buffer Overflow**: Writing outside the allocated memory bounds.

## Pointer Arithmetic
- \`ptr + 1\` moves the pointer by \`sizeof(type)\` bytes.
- \`void*\` pointers cannot support arithmetic directly.
`
        },
        sql: {
                "mysql-basics": `
# MySQL Basics

## SQL Commands (CRUD)
- **Create**: \`INSERT INTO table (cols) VALUES (vals);\`
- **Read**: \`SELECT cols FROM table WHERE condition;\`
- **Update**: \`UPDATE table SET col=val WHERE condition;\`
- **Delete**: \`DELETE FROM table WHERE condition;\`

## Keys
- **Primary Key**: Unique identifier for a row. Cannot be NULL.
- **Foreign Key**: Links to a Primary Key in another table. Enforces referential integrity.
- **Unique Key**: Ensures values are unique. Can be NULL (usually once).

## Joins
- **INNER JOIN**: Returns rows with match in both tables.
- **LEFT JOIN**: Returns all rows from left table, and matched rows from right.
- **RIGHT JOIN**: Returns all rows from right table, and matched rows from left.
- **FULL OUTER JOIN**: Returns rows when match in one of the tables.

## Order Of Execution
1. FROM / JOIN
2. WHERE
3. GROUP BY
4. HAVING
5. SELECT
6. ORDER BY
7. LIMIT
`,
                "mysql-advanced": `
# Advanced MySQL & Internals

## Indexing
- **B-Tree Index**: Default. Good for range queries (<, >, BETWEEN) and equality. Sorted structure.
- **Hash Index**: Good for equality lookups (O(1)), but no range queries.
- **Clustered Index**: The data rows are stored in the leaf nodes of the B-Tree (usually the Primary Key).
- **Non-Clustered (Secondary) Index**: Leaf nodes point to the Primary Key (or row address).

## Normalization
- **1NF**: Atomic values.
- **2NF**: 1NF + No partial dependencies (all non-key attributes dependent on *whole* primary key).
- **3NF**: 2NF + No transitive dependencies.

## Transactions (ACID)
- **Atomicity**: All or nothing.
- **Consistency**: DB remains in a valid state.
- **Isolation**: Concurrent transactions don't interfere.
- **Durability**: Committed data is saved permanently.

## Storage Engines
- **InnoDB**: Default. Supports Transactions (ACID) and Row-level locking.
- **MyISAM**: Older. No transactions. Table-level locking. faster for read-heavy workloads (historically).
`
        }
};
