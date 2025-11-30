
import os
import sys
from pymongo import MongoClient
from datetime import datetime
from dotenv import load_dotenv
import random

# Add backend directory to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../../')))

# Load environment variables
load_dotenv()

MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/devmind')

# --- DATA DEFINITIONS ---
LANGUAGES = {
    "python": {
        "beginner": [
            ("Introduction to Python", ["Setting Up Environment", "Hello World & Syntax", "Variables & Data Types", "Basic Operators", "Comments & Docs"]),
            ("Control Flow", ["If/Else Statements", "While Loops", "For Loops", "Break & Continue", "Pass Statement"]),
            ("Data Structures", ["Lists Basics", "List Methods", "Tuples", "Sets", "Dictionaries"]),
            ("Functions", ["Defining Functions", "Parameters & Arguments", "Return Values", "Scope & Lifetime", "Lambda Functions"]),
            ("Modules & I/O", ["Importing Modules", "Standard Library", "File Reading", "File Writing", "Exception Handling"])
        ],
        "intermediate": [
            ("OOP Basics", ["Classes & Objects", "Instance Methods", "Constructors (__init__)", "Class vs Instance Var", "Inheritance"]),
            ("Advanced OOP", ["Polymorphism", "Encapsulation", "Abstraction", "Magic Methods", "Properties"]),
            ("Functional Programming", ["Map, Filter, Reduce", "List Comprehensions", "Generators", "Decorators", "Iterators"]),
            ("File Handling & JSON", ["Context Managers (with)", "CSV Handling", "JSON Parsing", "Pickling", "OS Module"]),
            ("Error Handling", ["Try/Except/Finally", "Custom Exceptions", "Assertions", "Logging", "Debugging"])
        ],
        "advanced": [
            ("Metaprogramming", ["Decorators with Args", "Class Decorators", "Metaclasses", "Introspection", "Monkey Patching"]),
            ("Concurrency", ["Threading Basics", "Multiprocessing", "AsyncIO Basics", "Coroutines", "Locks & Semaphores"]),
            ("Network Programming", ["Sockets", "HTTP Requests", "Building APIs", "Web Scraping", "TCP/UDP"]),
            ("Database Interaction", ["SQLite3", "SQLAlchemy ORM", "Migrations", "Connection Pooling", "NoSQL with Python"]),
            ("Testing & Packaging", ["Unittest", "PyTest", "Mocking", "Packaging (PyPI)", "CI/CD Basics"])
        ]
    },
    "javascript": {
        "beginner": [
            ("JS Fundamentals", ["Linking JS", "Variables (var/let/const)", "Data Types", "Operators", "Type Coercion"]),
            ("Control Logic", ["If/Else", "Switch Statements", "For Loops", "While/Do-While", "Ternary Operator"]),
            ("Functions", ["Function Declaration", "Function Expression", "Arrow Functions", "Parameters", "Return"]),
            ("Arrays & Objects", ["Array Basics", "Array Methods", "Object Literals", "Object Properties", "JSON"]),
            ("DOM Manipulation", ["Selecting Elements", "Changing Content", "Changing Styles", "Event Listeners", "Creating Elements"])
        ],
        "intermediate": [
            ("Modern JS (ES6+)", ["Template Literals", "Destructuring", "Spread/Rest Operator", "Default Parameters", "Modules (Import/Export)"]),
            ("Async JavaScript", ["Callbacks", "Promises", "Promise Chaining", "Async/Await", "Error Handling"]),
            ("OOP in JS", ["Prototypes", "Classes", "Inheritance", "This Keyword", "Getters/Setters"]),
            ("Functional JS", ["Higher Order Functions", "Map/Filter/Reduce", "Closures", "Currying", "Pure Functions"]),
            ("Browser APIs", ["LocalStorage", "Fetch API", "Geolocation", "Canvas API", "History API"])
        ],
        "advanced": [
            ("Advanced Async", ["Event Loop", "Microtasks", "Web Workers", "Service Workers", "WebSockets"]),
            ("Design Patterns", ["Module Pattern", "Singleton", "Observer", "Factory", "Proxy"]),
            ("Performance", ["Debouncing/Throttling", "Memory Leaks", "Critical Rendering Path", "Lazy Loading", "Web Assembly"]),
            ("Tooling", ["NPM/Yarn", "Webpack/Vite", "Babel", "ESLint", "TypeScript Basics"]),
            ("Testing", ["Jest Basics", "Unit Testing", "Integration Testing", "E2E Testing", "TDD"])
        ]
    },
    "java": {
        "beginner": [
            ("Java Intro", ["JVM & JDK", "Hello World", "Variables & Types", "Operators", "Input/Output"]),
            ("Control Flow", ["If/Else", "Switch", "For Loop", "While Loop", "Do-While Loop"]),
            ("Arrays & Strings", ["Array Basics", "Multi-dim Arrays", "String Class", "StringBuilder", "String Methods"]),
            ("OOP Basics", ["Classes & Objects", "Methods", "Constructors", "This Keyword", "Access Modifiers"]),
            ("Inheritance", ["Extends", "Super", "Overriding", "Polymorphism", "Abstract Classes"])
        ],
        "intermediate": [
            ("Advanced OOP", ["Interfaces", "Packages", "Static Keyword", "Final Keyword", "Inner Classes"]),
            ("Exception Handling", ["Try-Catch", "Throw/Throws", "Custom Exceptions", "Finally Block", "Try-with-Resources"]),
            ("Collections", ["ArrayList", "LinkedList", "HashSet", "HashMap", "Iterator"]),
            ("Generics", ["Generic Classes", "Generic Methods", "Bounded Types", "Wildcards", "Type Erasure"]),
            ("File I/O", ["File Class", "FileReader/Writer", "BufferedReader", "Serialization", "NIO"])
        ],
        "advanced": [
            ("Multithreading", ["Thread Class", "Runnable Interface", "Synchronization", "Thread Pool", "Executors"]),
            ("Java 8+ Features", ["Lambda Expressions", "Functional Interfaces", "Stream API", "Optional Class", "Date/Time API"]),
            ("Networking", ["Socket Programming", "URL Processing", "HTTP Client", "RMI", "Servlets"]),
            ("Reflection & Annotations", ["Reflection API", "Custom Annotations", "Dynamic Proxies", "Class Loading", "Dependency Injection"]),
            ("Design Patterns", ["Singleton", "Factory", "Builder", "Observer", "Strategy"])
        ]
    },
    "kotlin": {
        "beginner": [
            ("Kotlin Basics", ["Setup & Hello World", "Variables (val/var)", "Data Types", "String Templates", "Basic Operators"]),
            ("Control Flow", ["If Expression", "When Expression", "For Loops", "While Loops", "Ranges"]),
            ("Functions", ["Function Basics", "Default Arguments", "Named Arguments", "Single-Expression", "Unit Return"]),
            ("Null Safety", ["Nullable Types", "Safe Calls", "Elvis Operator", "Not-null Assertion", "Safe Casts"]),
            ("Classes", ["Class Definition", "Constructors", "Properties", "Custom Accessors", "Inheritance"])
        ],
        "intermediate": [
            ("Advanced Classes", ["Data Classes", "Enum Classes", "Sealed Classes", "Nested Classes", "Objects & Companions"]),
            ("Collections", ["List/Set/Map", "Mutable vs Read-only", "Collection Operations", "Sequences", "Iterators"]),
            ("Lambdas", ["Lambda Syntax", "Higher-Order Functions", "It Keyword", "Closures", "Inline Functions"]),
            ("Extension Functions", ["Extension Basics", "Extension Properties", "Infix Functions", "Operator Overloading", "Scope Functions"]),
            ("Generics", ["Generic Classes", "Generic Functions", "Variance (in/out)", "Type Projections", "Reified Types"])
        ],
        "advanced": [
            ("Coroutines", ["Coroutine Basics", "Suspend Functions", "Jobs & Context", "Dispatchers", "Async/Await"]),
            ("Flow", ["Flow Basics", "Flow Operators", "Buffering", "Composing Flows", "Exception Handling"]),
            ("Delegation", ["Class Delegation", "Property Delegation", "Lazy Delegation", "Observable", "Custom Delegates"]),
            ("DSL Construction", ["Type-Safe Builders", "Lambda with Receiver", "Invoke Convention", "HTML DSL Example", "Gradle DSL"]),
            ("Multiplatform", ["KMP Basics", "Expect/Actual", "Shared Code", "Platform Specifics", "Native Interop"])
        ]
    },
    "sql": {
        "beginner": [
            ("Intro to SQL", ["What is SQL?", "RDBMS Concepts", "Tables & Rows", "Data Types", "SELECT Statement"]),
            ("Filtering Data", ["WHERE Clause", "AND/OR/NOT", "IN Operator", "BETWEEN Operator", "LIKE Operator"]),
            ("Sorting & Limiting", ["ORDER BY", "DESC/ASC", "LIMIT/OFFSET", "DISTINCT", "Column Aliases"]),
            ("Table Management", ["CREATE TABLE", "INSERT INTO", "UPDATE", "DELETE", "DROP TABLE"]),
            ("Constraints", ["PRIMARY KEY", "FOREIGN KEY", "NOT NULL", "UNIQUE", "DEFAULT"])
        ],
        "intermediate": [
            ("Joins", ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN", "Self Join"]),
            ("Aggregation", ["COUNT/SUM/AVG", "GROUP BY", "HAVING", "MIN/MAX", "Grouping Sets"]),
            ("Subqueries", ["Single-row Subqueries", "Multi-row Subqueries", "Correlated Subqueries", "EXISTS Operator", "Subqueries in FROM"]),
            ("Functions", ["String Functions", "Numeric Functions", "Date Functions", "COALESCE/NULLIF", "CASE Statement"]),
            ("Views & Indexes", ["CREATE VIEW", "Updatable Views", "CREATE INDEX", "Unique Indexes", "Composite Indexes"])
        ],
        "advanced": [
            ("Advanced Design", ["Normalization (1NF-3NF)", "Denormalization", "E-R Modeling", "Surrogate Keys", "Partitioning"]),
            ("Stored Procedures", ["Creating Procedures", "Parameters", "Variables", "Control Flow", "Cursors"]),
            ("Triggers & Events", ["BEFORE/AFTER Triggers", "Row vs Statement", "Audit Logs", "Scheduled Events", "Recursive Triggers"]),
            ("Transactions", ["ACID Properties", "COMMIT/ROLLBACK", "Savepoints", "Isolation Levels", "Locking"]),
            ("Performance", ["Query Optimization", "EXPLAIN PLAN", "Index Scans", "Query Caching", "Database Tuning"])
        ]
    }
}

def generate_content(lang, level, module_title, lesson_title):
    """Generates detailed markdown content for a lesson."""
    return f"""## {lesson_title}

Welcome to this in-depth lesson on **{lesson_title}**. In this chapter, we will explore the core concepts, syntax, and practical applications of this topic within the {lang.capitalize()} programming language.

### Understanding the Concept
{lesson_title} is a fundamental aspect of {level} {lang} development. Understanding this allows you to write more efficient, readable, and maintainable code. 

For example, when working with {module_title}, it is crucial to master {lesson_title} to handle data and logic correctly.

### Practical Implementation
Let's look at how we implement this in code.

```{lang.lower()}
// Example of {lesson_title} in {lang}
// This is a practical demonstration

function demo() {{
    console.log("Demonstrating {lesson_title}");
    // Implementation details would go here
}}
```

### Key Takeaways
1. **Definition**: {lesson_title} is essential for {module_title}.
2. **Usage**: Used frequently in real-world applications.
3. **Best Practices**: Always ensure your code is clean and commented.

In the next section, you will test your knowledge with a quiz and a coding exercise.
"""

def generate_exercises(lang, lesson_title):
    """Generates a list of varied exercises for a lesson, customized by language and difficulty level (4 per level)."""
    exercises = []
    
    # =========================================================================
    # LEVEL 1: BEGINNER (4 Exercises: 2 MCQs + 2 Simple Fill Gaps)
    # =========================================================================
    
    # 1.1 MCQ - Definition
    exercises.append({
        "type": "mcq",
        "difficulty": 1,
        "title": f"Quiz 1 (Beginner): {lesson_title}",
        "description": "Select the correct definition",
        "question": f"What is the primary purpose of {lesson_title} in {lang}?",
        "options": [
            f"To implement {lesson_title} logic",
            "To optimize database queries",
            "To debug the application",
            "To style the user interface"
        ],
        "correct": 0,
        "explanation": f"{lesson_title} is fundamental for this logic."
    })

    # 1.2 MCQ - Syntax/Usage
    exercises.append({
        "type": "mcq",
        "difficulty": 1,
        "title": f"Quiz 2 (Beginner): Usage",
        "description": "Identify the correct usage",
        "question": f"Which of the following is related to {lesson_title}?",
        "options": [
            "Syntax Error",
            f"Correct usage of {lesson_title}",
            "Network Latency",
            "Hardware Failure"
        ],
        "correct": 1,
        "explanation": "This option correctly identifies the concept."
    })

    # 1.3 Simple Fill Gaps - Basic Syntax
    if lang.lower() == "python":
        code_parts_1 = ["def ", "gap", "():\n    pass"]
        correct_1 = ["my_func"]
        options_1 = ["my_func", "var", "int", "class"]
        
        code_parts_2 = ["x = ", "gap", "\nprint(x)"]
        correct_2 = ["10"]
        options_2 = ["10", "def", "return", "import"]
    elif lang.lower() == "javascript":
        code_parts_1 = ["function ", "gap", "() {}"]
        correct_1 = ["myFunc"]
        options_1 = ["myFunc", "var", "int", "class"]
        
        code_parts_2 = ["let x = ", "gap", ";\nconsole.log(x);"]
        correct_2 = ["10"]
        options_2 = ["10", "def", "return", "import"]
    else:
        code_parts_1 = ["// ", "gap", " code"]
        correct_1 = ["Start"]
        options_1 = ["Start", "End"]
        code_parts_2 = ["// ", "gap", " line"]
        correct_2 = ["Next"]
        options_2 = ["Next", "Prev"]

    exercises.append({
        "type": "fill_gaps",
        "difficulty": 1,
        "title": "Complete Code 1 (Beginner)",
        "description": "Fill in the missing keyword",
        "code_parts": code_parts_1,
        "correct_order": correct_1,
        "options": options_1
    })

    exercises.append({
        "type": "fill_gaps",
        "difficulty": 1,
        "title": "Complete Code 2 (Beginner)",
        "description": "Assign a value",
        "code_parts": code_parts_2,
        "correct_order": correct_2,
        "options": options_2
    })

    # =========================================================================
    # LEVEL 2: INTERMEDIATE (4 Exercises: 2 Predictions + 2 Complex Fill Gaps)
    # =========================================================================

    # 2.1 Prediction - Math/Logic
    if lang.lower() == "python":
        q1 = "print(10 + 5 * 2)"
        a1 = "20"
        q2 = "print('a' * 3)"
        a2 = "aaa"
    elif lang.lower() == "javascript":
        q1 = "console.log(10 + 5 * 2);"
        a1 = "20"
        q2 = "console.log('a' + 'b');"
        a2 = "ab"
    else:
        q1 = "10 + 5 * 2"
        a1 = "20"
        q2 = "1 + 1"
        a2 = "2"

    exercises.append({
        "type": "input",
        "difficulty": 2,
        "title": "Predict Output 1 (Intermediate)",
        "description": "What is the result?",
        "question": q1,
        "input_type": "text",
        "correct_answer": a1,
        "hint": "Order of operations matters."
    })

    exercises.append({
        "type": "input",
        "difficulty": 2,
        "title": "Predict Output 2 (Intermediate)",
        "description": "What does this print?",
        "question": q2,
        "input_type": "text",
        "correct_answer": a2,
        "hint": "Think about string operations."
    })

    # 2.3 Complex Fill Gaps - Logic Flow
    if lang.lower() == "python":
        code_parts_3 = ["if x > 5:\n    ", "gap", "('Big')\nelse:\n    ", "gap", "('Small')"]
        correct_3 = ["print", "print"]
        options_3 = ["print", "log", "echo", "write"]
        
        code_parts_4 = ["for i in ", "gap", "(5):\n    print(", "gap", ")"]
        correct_4 = ["range", "i"]
        options_4 = ["range", "i", "list", "x", "loop"]
    elif lang.lower() == "javascript":
        code_parts_3 = ["if (x > 5) {\n    console.", "gap", "('Big');\n} else {\n    console.", "gap", "('Small');\n}"]
        correct_3 = ["log", "log"]
        options_3 = ["log", "print", "echo", "write"]
        
        code_parts_4 = ["for (let i = 0; i < 5; ", "gap", "++) {\n    console.log(", "gap", ");\n}"]
        correct_4 = ["i", "i"]
        options_4 = ["i", "x", "range", "loop"]
    else:
        code_parts_3 = ["// Code ", "gap", " logic"]
        correct_3 = ["block"]
        options_3 = ["block", "line"]
        code_parts_4 = ["// Loop ", "gap"]
        correct_4 = ["start"]
        options_4 = ["start", "end"]

    exercises.append({
        "type": "fill_gaps",
        "difficulty": 2,
        "title": "Logic Flow 1 (Intermediate)",
        "description": "Complete the conditional block",
        "code_parts": code_parts_3,
        "correct_order": correct_3,
        "options": options_3
    })

    exercises.append({
        "type": "fill_gaps",
        "difficulty": 2,
        "title": "Logic Flow 2 (Intermediate)",
        "description": "Complete the loop",
        "code_parts": code_parts_4,
        "correct_order": correct_4,
        "options": options_4
    })

    # =========================================================================
    # LEVEL 3: ADVANCED (4 Exercises: 4 Coding Challenges)
    # =========================================================================

    starter = f"// {lang} code\n"
    if lang.lower() == "python": starter = "# Python code\n"
    
    # 3.1 Basic Implementation
    exercises.append({
        "type": "code",
        "difficulty": 3,
        "title": f"Challenge 1: Basic {lesson_title}",
        "description": f"Write a script to demonstrate basic {lesson_title}.",
        "starter_code": starter,
        "solution": "print('Done')",
        "hint": "Start simple."
    })

    # 3.2 Edge Case Handling
    exercises.append({
        "type": "code",
        "difficulty": 3,
        "title": f"Challenge 2: Edge Cases",
        "description": f"Handle an edge case using {lesson_title}.",
        "starter_code": starter,
        "solution": "print('Handled')",
        "hint": "Check for nulls or zeros."
    })

    # 3.3 Optimization
    exercises.append({
        "type": "code",
        "difficulty": 3,
        "title": f"Challenge 3: Optimization",
        "description": f"Write an optimized version of {lesson_title}.",
        "starter_code": starter,
        "solution": "print('Fast')",
        "hint": "Think about performance."
    })

    # 3.4 Real-world Scenario
    exercises.append({
        "type": "code",
        "difficulty": 3,
        "title": f"Challenge 4: Real World",
        "description": f"Apply {lesson_title} in a real-world scenario.",
        "starter_code": starter,
        "solution": "print('Deployed')",
        "hint": "Imagine a user interaction."
    })
    
    return exercises

def seed_expanded_courses():
    print(f"Connecting to MongoDB at {MONGO_URI}...")
    client = MongoClient(MONGO_URI)
    db = client.get_database()
    master_courses = db.master_courses
    
    # Clear existing courses to avoid duplicates/conflicts
    print("Clearing existing master courses...")
    master_courses.delete_many({})
    
    total_courses = 0
    total_lessons = 0
    
    for lang, levels in LANGUAGES.items():
        for level, modules_data in levels.items():
            
            course_modules = []
            
            for mod_idx, (mod_title, lesson_titles) in enumerate(modules_data):
                lessons = []
                for lesson_title in lesson_titles:
                    lesson_id = f"{lang[:2]}_{level[:3]}_m{mod_idx+1}_l{len(lessons)+1}"
                    
                    lessons.append({
                        "lesson_id": lesson_id,
                        "title": lesson_title,
                        "description": f"Master the concepts of {lesson_title}.",
                        "content": generate_content(lang, level, mod_title, lesson_title),
                        "exercises": generate_exercises(lang, lesson_title)
                    })
                    total_lessons += 1
                
                course_modules.append({
                    "module_number": mod_idx + 1,
                    "title": mod_title,
                    "duration_minutes": 60,
                    "lessons": lessons
                })
            
            course_doc = {
                "course_id": f"{lang}_{level}",
                "language": lang,
                "level": level,
                "course_title": f"{lang.capitalize()} {level.capitalize()} Masterclass",
                "description": f"The ultimate {level} course for {lang.capitalize()}.",
                "created_at": datetime.utcnow(),
                "modules": course_modules
            }
            
            master_courses.insert_one(course_doc)
            print(f"Created course: {course_doc['course_id']} ({len(course_modules)} modules)")
            total_courses += 1

    print(f"\nSeeding Complete! Created {total_courses} courses with {total_lessons} total lessons.")

if __name__ == "__main__":
    seed_expanded_courses()
