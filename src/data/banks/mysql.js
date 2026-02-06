export const mysqlBank = {
    // --- MODULE 1: Basics ---
    "mysql-basics-level-1": [
        { id: "mb1-1", type: "multiple-choice", question: "Command to retrieve data?", options: ["SELECT", "GET", "FETCH", "RETURN"], correctAnswer: 0 },
        { id: "mb1-2", type: "multiple-choice", question: "Clause to filter rows?", options: ["WHERE", "HAVING", "FILTER", "LIMIT"], correctAnswer: 0 },
        { id: "mb1-3", type: "coding", question: "Select all columns from 'users'.", starterCode: "SELECT * FROM users;" },
        { id: "mb1-4", type: "multiple-choice", question: "How to sort results descending?", options: ["ORDER BY ... DESC", "SORT DESC", "DESCENDING", "Z-A"], correctAnswer: 0 },
        { id: "mb1-5", type: "multiple-choice", question: "Which is a DDL command?", options: ["CREATE", "SELECT", "INSERT", "DELETE"], correctAnswer: 0 }
    ],

    // --- MODULE 2: Advanced ---
    "mysql-advanced-level-1": [
        { id: "ma1-1", type: "multiple-choice", question: "Window function to rank without gaps?", options: ["DENSE_RANK()", "RANK()", "ROW_NUMBER()", "NTILE()"], correctAnswer: 0 },
        { id: "ma1-2", type: "multiple-choice", question: "CTE stands for?", options: ["Common Table Expression", "Code Table Entry", "Core Table Entity", "None"], correctAnswer: 0 },
        { id: "ma1-3", type: "coding", question: "Define a CTE named 'sales'.", starterCode: "WITH sales AS (SELECT * FROM orders) ..." },
        { id: "ma1-4", type: "multiple-choice", question: "JSON function to extract value?", options: ["JSON_EXTRACT", "JSON_GET", "GET_JSON", "EXTRACT"], correctAnswer: 0 },
        { id: "ma1-5", type: "multiple-choice", question: "What is a Stored Procedure?", options: ["Saved SQL code", "Temporary table", "Trigger", "Index"], correctAnswer: 0 }
    ],

    // --- MODULE 3: Optimization ---
    "mysql-optimization-level-1": [
        { id: "mo1-1", type: "multiple-choice", question: "Data structure for MySQL Indexes?", options: ["B+ Tree", "Binary Tree", "Hash Map", "Graph"], correctAnswer: 0 },
        { id: "mo1-2", type: "multiple-choice", question: "Command to analyze query performance?", options: ["EXPLAIN", "ANALYZE", "PROFILE", "SHOW"], correctAnswer: 0 },
        { id: "mo1-3", type: "coding", question: "Create an index on 'email'.", starterCode: "CREATE INDEX idx_email ON users(email);" },
        { id: "mo1-4", type: "multiple-choice", question: "What is a clustered index?", options: ["Sorts actual data rows", "Separate pointer structure", "Hash index", "Temporary"], correctAnswer: 0 },
        { id: "mo1-5", type: "multiple-choice", question: "Which join is usually fastest?", options: ["INNER JOIN", "CROSS JOIN", "OUTER JOIN", "CARTESIAN"], correctAnswer: 0 }
    ],

    // --- MODULE 4: Concurrency ---
    "mysql-concurrency-level-1": [
        { id: "mc1-1", type: "multiple-choice", question: "What does ACID stand for?", options: ["Atomicity, Consistency, Isolation, Durability", "Auto, Const, Iso, Durability", "Atom, Core, Iso, Data", "None"], correctAnswer: 0 },
        { id: "mc1-2", type: "multiple-choice", question: "Default isolation level in InnoDB?", options: ["REPEATABLE READ", "READ COMMITTED", "SERIALIZABLE", "READ UNCOMMITTED"], correctAnswer: 0 },
        { id: "mc1-3", type: "coding", question: "Start a transaction.", starterCode: "START TRANSACTION;" },
        { id: "mc1-4", type: "multiple-choice", question: "What prevents Dirty Reads?", options: ["Read Committed", "Read Uncommitted", "No lock", "Simple Read"], correctAnswer: 0 },
        { id: "mc1-5", type: "multiple-choice", question: "What is a Deadlock?", options: ["Circular wait for resources", "Server crash", "Slow query", "Disk full"], correctAnswer: 0 }
    ],

    // --- MODULE 5: Architecture ---
    "mysql-architecture-level-1": [
        { id: "march1-1", type: "multiple-choice", question: "Master-Slave replication uses which log?", options: ["Binary Log (Binlog)", "Error Log", "General Log", "Undo Log"], correctAnswer: 0 },
        { id: "march1-2", type: "multiple-choice", question: "What is Sharding?", options: ["Horizontal partitioning across servers", "Vertical splitting", "Backup", "Indexing"], correctAnswer: 0 },
        { id: "march1-3", type: "coding", question: "Command to show binary logs.", starterCode: "SHOW BINARY LOGS;" },
        { id: "march1-4", type: "multiple-choice", question: "Difference between vertical and horizontal scaling?", options: ["Hardware vs Nodes", "Nodes vs Hardware", "Same", "None"], correctAnswer: 0 },
        { id: "march1-5", type: "multiple-choice", question: "Purpose of ProxySQL?", options: ["Load balancing/Splitting", "Database engine", "Storage", "Backup"], correctAnswer: 0 }
    ],

    // --- MODULE 6: Scenarios ---
    "mysql-scenarios-level-1": [
        { id: "ms1-1", type: "multiple-choice", question: "Best type for financial data?", options: ["DECIMAL", "FLOAT", "DOUBLE", "INT"], correctAnswer: 0 },
        { id: "ms1-2", type: "multiple-choice", question: "How to handle 1 vs many relationship?", options: ["Foreign Key", "One table", "CSV string", "No relation"], correctAnswer: 0 },
        { id: "ms1-3", type: "coding", question: "Delete duplicate rows.", starterCode: "DELETE t1 FROM table t1..." },
        { id: "ms1-4", type: "multiple-choice", question: "First Normal Form (1NF) requires?", options: ["Atomicity", "Keys", "Transitivity", "No partial dep"], correctAnswer: 0 },
        { id: "ms1-5", type: "multiple-choice", question: "Prevent SQL Injection?", options: ["Prepared Statements", "String Concatenation", "Validation only", "Trust user"], correctAnswer: 0 }
    ]
};
