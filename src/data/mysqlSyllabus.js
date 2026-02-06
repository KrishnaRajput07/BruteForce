export const MYSQL_SYLLABUS = [
    {
        id: "mysql-basics",
        module: "SQL Basics & Execution Logic",
        description: "Foundation of SQL query execution and data modeling.",
        levels: [
            { level: 1, title: "Logical Execution Order", topics: ["FROM -> WHERE", "GROUP BY logic", "SELECT -> LIMIT", "Alias visibility"] },
            { level: 2, title: "Data Types & Constraints", topics: ["Int vs BigInt", "Char vs Varchar", "Foreign Keys", "Check Constraints"] },
            { level: 3, title: "CRUD Foundations", topics: ["Insert variants", "Update Safety", "Delete vs Truncate", "Select * pitfalls"] },
            { level: 4, title: "DDL vs DML vs DCL", topics: ["Alter Table", "Grant/Revoke", "Transaction Control", "Schema management"] },
            { level: 5, title: "Aggregation & Grouping", topics: ["Count/Sum/Avg", "Group By semantics", "Having vs Where", "Nulls in Aggregates"] },
            { level: 6, title: "Joins & Set Theory", topics: ["Inner/Outer Joins", "Cross Joins", "Union vs Union All", "Intersect/Except"] },
            { level: 7, title: "Subqueries", topics: ["Correlated Subqueries", "Scalar Subqueries", "Exists vs In", "Performance issues"] },
            { level: 8, title: "NULL Handling & Logic", topics: ["Three-valued logic", "Coalesce", "NullIf", "Is Null Predicate"] },
            { level: 9, title: "Views & Temporary Tables", topics: ["Materialized Views (concept)", "Session Scope", "Security via Views", "Complex Query Simplification"] },
            { level: 10, title: "Common String/Date Functions", topics: ["Concat", "Substring", "Date_Add/Diff", "Formatting/Parsing"] }
        ]
    },
    {
        id: "mysql-advanced",
        module: "Advanced Queries & Window Functions",
        description: "Master modern SQL for analytical queries.",
        levels: [
            { level: 1, title: "Window Functions Basics", topics: ["Over Clause", "Partitions", "Order By in Window", "Frame Specification"] },
            { level: 2, title: "Ranking Functions", topics: ["Row_Number", "Rank", "Dense_Rank", "Ntile"] },
            { level: 3, title: "Value Window Functions", topics: ["Lag", "Lead", "First_Value", "Last_Value"] },
            { level: 4, title: "Running Totals & Moving Avgs", topics: ["Unbounded Preceding", "Range vs Rows", "Cumulative Sums", "Rolling Metrics"] },
            { level: 5, title: "CTEs (Common Table Expressions)", topics: ["With Clause", "Readability", "Recursive CTEs", "Tree Traversal"] },
            { level: 6, title: "Gaps & Islands Problem", topics: ["Identifying Sequences", "Data Grouping", "Advanced Pattern Matching", "Row_Number specific solution"] },
            { level: 7, title: "Pivot & Unpivot Techniques", topics: ["Case When Aggregation", "Dynamic SQL", "Reporting Layouts", "Json_Table"] },
            { level: 8, title: "JSON Data Handling", topics: ["JSON Type", "Json_Extract", "Json_Arrayagg", "Hybrid SQL/NoSQL"] },
            { level: 9, title: "Stored Procedures", topics: ["Variables", "Loops/Cursors", "Input/Output Params", "Error Handling"] },
            { level: 10, title: "User Defined Functions", topics: ["Deterministic vs Non-deterministic", "Scalar UDFs", "Performance overhead", "Triggers intuition"] }
        ]
    },
    {
        id: "mysql-optimization",
        module: "Indexes & Optimization",
        description: "Performance tuning and internal mechanics.",
        levels: [
            { level: 1, title: "Indexing Internals (B+ Trees)", topics: ["Leaf Nodes", "Height", "Fan-out", "Lookup cost"] },
            { level: 2, title: "Clustered vs Secondary Indexes", topics: ["Primary Key storage", "Pointer to PK", "Covering Index", "Index seeks vs scans"] },
            { level: 3, title: "Composite Indexes", topics: ["Leftmost Prefix Rule", "Column Order importance", "Index selectivity", "Skipping columns"] },
            { level: 4, title: "Covering Indexes", topics: ["Index Only Scan", "Avoiding Table Heap", "Performance gains", "Index size"] },
            { level: 5, title: "Performance Schema & Logs", topics: ["Slow Query Log", "Show Profile", "Query Cost", "Rows Examined"] },
            { level: 6, title: "Explain Plan Analysis", topics: ["Select Type", "Type (ALL/Ref/Range)", "Extra column (Filesort/Temp)", "Key usage"] },
            { level: 7, title: "Query Cache vs Buffer Pool", topics: ["LRU List", "Dirty Pages", "InnoDB Buffer Pool", "Memory sizing"] },
            { level: 8, title: "Cardinality & Statistics", topics: ["Analyze Table", "Histogram stats", "Optimizer confusion", "Index hints"] },
            { level: 9, title: "Index Fragmentation", topics: ["Page splits", "Fill factor", "Optimize Table", "Rebuild impact"] },
            { level: 10, title: "Force Index & Optimizer Hints", topics: ["Ignore Index", "Force Index", "Straight Join", "Optimizer Switches"] }
        ]
    },
    {
        id: "mysql-concurrency",
        module: "Transactions & Concurrency",
        description: "Ensuring data integrity in concurrent environments.",
        levels: [
            { level: 1, title: "ACID Properties", topics: ["Atomicity", "Consistency", "Isolation", "Durability"] },
            { level: 2, title: "Isolation Levels", topics: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"] },
            { level: 3, title: "Dirty Reads & Phantoms", topics: ["Phenomena types", "Isolation anomalies", "Non-repeatable reads", "Standard SQL definitions"] },
            { level: 4, title: "Row-Level vs Table-Level Locking", topics: ["Lock Granularity", "Intention Locks", "Shared vs Exclusive", "Lock escalation"] },
            { level: 5, title: "Deadlock Detection", topics: ["Wait-for graph", "Deadlock victim", "Retry logic", "Lock timeouts"] },
            { level: 6, title: "MVCC Basics", topics: ["Undo Log", "Read Views", "Snapshot Isolation", "Non-blocking reads"] },
            { level: 7, title: "Optimistic vs Pessimistic Locking", topics: ["Select For Update", "Version Columns", "CAS patterns", "Application level locking"] },
            { level: 8, title: "Savepoints & Rollbacks", topics: ["Nested transactions", "Partial rollback", "Atomic blocks", "Error recovery"] },
            { level: 9, title: "InnoDB Buffer Pool Locking", topics: ["Latch contention", "Mutexes", "Spin locks", "Internal synchronization"] },
            { level: 10, title: "XA Transactions", topics: ["Two-phase commit", "Distributed transactions", "Prepare/Commit", "Consistency across DBs"] }
        ]
    },
    {
        id: "mysql-architecture",
        module: "Scaling & Architecture",
        description: "Designing for high availability and scale.",
        levels: [
            { level: 1, title: "Master-Slave Replication", topics: ["Binary Log", "Relay Log", "Async Replication", "Replication lag"] },
            { level: 2, title: "Master-Master & Multi-Source", topics: ["Circular replication", "Conflict resolution", "Write distribution", "Topologies"] },
            { level: 3, title: "Horizontal vs Vertical Scaling", topics: ["Hardware limits", "Sharding justification", "Cost analysis", "Operational complexity"] },
            { level: 4, title: "Sharding Strategies", topics: ["Key based", "Range based", "Directory based", "Resharding pain"] },
            { level: 5, title: "Read-Write Splitting", topics: ["Load balancers", "Connection routing", "Stale reads", "Middleware (ProxySQL)"] },
            { level: 6, title: "High Availability", topics: ["Failover automation", "Virtual IP", "Orchestrators", "Heartbeats"] },
            { level: 7, title: "Backup & Recovery", topics: ["mysqldump", "Xtrabackup", "Point in Time Recovery", "Cold vs Hot backup"] },
            { level: 8, title: "MySQL vs NoSQL Tradeoffs", topics: ["Schema flexibility", "Consistency models", "Query capability", "Use case fit"] },
            { level: 9, title: "Partitioning", topics: ["Partition Pruning", "Range/List/Hash", "File maintenance", "Partition management"] },
            { level: 10, title: "ProxySQL & Pooling", topics: ["Connection persistence", "Query caching", "Traffic routing", "Multiplexing"] }
        ]
    },
    {
        id: "mysql-scenarios",
        module: "Schema Design & Case Studies",
        description: "Real-world database design patterns.",
        levels: [
            { level: 1, title: "The 'Nth Highest' Pattern", topics: ["Limit/Offset", "Window Function approach", "Self Join", "Dense Rank"] },
            { level: 2, title: "De-duplication Techniques", topics: ["Group by Having", "Delete with Join", "Temporary tables", "Window functions"] },
            { level: 3, title: "Schema Normalization", topics: ["1NF, 2NF, 3NF", "BCNF", "Denormalization trade-offs", "Redundancy"] },
            { level: 4, title: "E-commerce Schema", topics: ["Products/Variants", "Orders/LineItems", "Inventory locking", "Price history"] },
            { level: 5, title: "Social Media Schema", topics: ["Follower graph", "Feed generation", "Polymorphic associations", "Activity logs"] },
            { level: 6, title: "Pagination Optimization", topics: ["Offset problem", "Keyset pagination (Seek method)", "Infinite scroll API", "Index usage"] },
            { level: 7, title: "Audit Logging Strategy", topics: ["Trigger based", "App based", "Shadow tables", "JSON logs"] },
            { level: 8, title: "Soft Delete vs Hard Delete", topics: ["IsActive flag", "DeletedAt timestamp", "Unique index issues", "GDPR compliance"] },
            { level: 9, title: "Migrations at Scale", topics: ["Online DDL", "pt-online-schema-change", "Ghost", "Backward compatibility"] },
            { level: 10, title: "SQL Injection Prevention", topics: ["Prepared Statements", "Input Sanitation", "ORM protections", "Least Privilege"] }
        ]
    }
];
