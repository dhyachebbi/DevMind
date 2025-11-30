
import os
import sys
from pymongo import MongoClient
from datetime import datetime
from dotenv import load_dotenv

# Add backend directory to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../../')))

# Load environment variables
load_dotenv()

MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/devmind')

def create_lesson(id_prefix, title, description, content_md, quiz_q, ex_title, ex_desc, ex_code, ex_sol):
    """Helper to create a consistent lesson structure"""
    return {
        "lesson_id": f"{id_prefix}_{title.lower().replace(' ', '_')}",
        "title": title,
        "description": description,
        "content": content_md,
        "quiz": {
            "questions": quiz_q
        },
        "exercises": [
            {
                "title": ex_title,
                "description": ex_desc,
                "starter_code": ex_code,
                "solution": ex_sol
            }
        ]
    }

def get_python_courses():
    # --- PYTHON BEGINNER ---
    py_beg = {
        "course_id": "python_beginner",
        "language": "python",
        "level": "beginner",
        "course_title": "Python for Beginners: Start Coding Today",
        "description": "Master the basics of Python, the world's most popular language.",
        "created_at": datetime.utcnow(),
        "modules": [
            {
                "module_number": 1,
                "title": "Python Basics",
                "duration_minutes": 45,
                "lessons": [
                    create_lesson(
                        "py_beg_m1", "Setup & Hello World", "Install Python and write your first script.",
                        "## Setup\n\nInstall Python from python.org.\n\n```python\nprint('Hello World')\n```",
                        [{"question": "Function to print?", "options": ["echo", "print", "log"], "correct": 1}],
                        "First Script", "Print your name", "print('...')", "print('My Name')"
                    ),
                    create_lesson(
                        "py_beg_m1", "Variables", "Storing data in variables.",
                        "## Variables\n\nVariables store data.\n```python\nx = 5\nname = 'Alice'\n```",
                        [{"question": "Valid variable name?", "options": ["2var", "_var", "var-2"], "correct": 1}],
                        "Store Age", "Create variable age=20", "age = ", "age = 20"
                    )
                ]
            },
            {
                "module_number": 2,
                "title": "Control Flow",
                "duration_minutes": 60,
                "lessons": [
                    create_lesson(
                        "py_beg_m2", "If Statements", "Making decisions.",
                        "## If/Else\n\n```python\nif x > 0:\n  print('Pos')\n```",
                        [{"question": "Keyword for else if?", "options": ["elseif", "elif", "else if"], "correct": 1}],
                        "Check Zero", "Check if x is 0", "if x == 0:", "if x == 0:\n  print('Zero')"
                    )
                ]
            }
        ]
    }

    # --- PYTHON INTERMEDIATE ---
    py_int = {
        "course_id": "python_intermediate",
        "language": "python",
        "level": "intermediate",
        "course_title": "Intermediate Python: OOP & Modules",
        "description": "Level up with Object Oriented Programming.",
        "created_at": datetime.utcnow(),
        "modules": [
            {
                "module_number": 1,
                "title": "OOP Fundamentals",
                "duration_minutes": 90,
                "lessons": [
                    create_lesson(
                        "py_int_m1", "Classes & Objects", "Blueprints for data.",
                        "## Classes\n\n```python\nclass Dog:\n  def bark(self):\n    print('Woof')\n```",
                        [{"question": "Keyword to define class?", "options": ["def", "class", "struct"], "correct": 1}],
                        "Create Cat", "Create Cat class with meow method", "class Cat:", "class Cat:\n  def meow(self):\n    print('Meow')"
                    )
                ]
            }
        ]
    }

    # --- PYTHON ADVANCED ---
    py_adv = {
        "course_id": "python_advanced",
        "language": "python",
        "level": "advanced",
        "course_title": "Advanced Python: Metaprogramming & Async",
        "description": "Master complex Python topics.",
        "created_at": datetime.utcnow(),
        "modules": [
            {
                "module_number": 1,
                "title": "Advanced Features",
                "duration_minutes": 120,
                "lessons": [
                    create_lesson(
                        "py_adv_m1", "Decorators", "Modifying functions.",
                        "## Decorators\n\nWrappers around functions.\n```python\n@my_decorator\ndef func():\n  pass\n```",
                        [{"question": "Symbol for decorator?", "options": ["#", "@", "%"], "correct": 1}],
                        "Log Decorator", "Create a logging decorator", "def log(func):", "def log(func):\n  def wrapper():\n    print('Log')\n    func()\n  return wrapper"
                    )
                ]
            }
        ]
    }
    return [py_beg, py_int, py_adv]

def get_js_courses():
    # --- JS BEGINNER ---
    js_beg = {
        "course_id": "javascript_beginner",
        "language": "javascript",
        "level": "beginner",
        "course_title": "JavaScript Basics: Web Logic",
        "description": "Learn the language of the web.",
        "created_at": datetime.utcnow(),
        "modules": [
            {
                "module_number": 1,
                "title": "JS Intro",
                "duration_minutes": 45,
                "lessons": [
                    create_lesson(
                        "js_beg_m1", "Variables", "Let, Const, Var",
                        "## Variables\n\nUse `let` and `const`.\n```javascript\nlet x = 10;\nconst pi = 3.14;\n```",
                        [{"question": "Which is constant?", "options": ["let", "var", "const"], "correct": 2}],
                        "Declare Name", "Create const name", "const name =", "const name = 'Dev';"
                    )
                ]
            }
        ]
    }
    
    # --- JS INTERMEDIATE ---
    js_int = {
        "course_id": "javascript_intermediate",
        "language": "javascript",
        "level": "intermediate",
        "course_title": "Modern JavaScript: ES6+",
        "description": "Arrow functions, promises, and more.",
        "created_at": datetime.utcnow(),
        "modules": [
            {
                "module_number": 1,
                "title": "ES6 Features",
                "duration_minutes": 60,
                "lessons": [
                    create_lesson(
                        "js_int_m1", "Arrow Functions", "Shorter syntax.",
                        "## Arrow Functions\n\n```javascript\nconst add = (a, b) => a + b;\n```",
                        [{"question": "Arrow symbol?", "options": ["->", "=>", "<-"], "correct": 1}],
                        "Rewrite Function", "Rewrite as arrow function", "function greet() {}", "const greet = () => {}"
                    )
                ]
            }
        ]
    }

    # --- JS ADVANCED ---
    js_adv = {
        "course_id": "javascript_advanced",
        "language": "javascript",
        "level": "advanced",
        "course_title": "Advanced JS: Async & Patterns",
        "description": "Deep dive into JS runtime.",
        "created_at": datetime.utcnow(),
        "modules": [
            {
                "module_number": 1,
                "title": "Async Programming",
                "duration_minutes": 90,
                "lessons": [
                    create_lesson(
                        "js_adv_m1", "Async/Await", "Handling promises cleanly.",
                        "## Async/Await\n\n```javascript\nasync function getData() {\n  const res = await fetch(url);\n}```",
                        [{"question": "Keyword before function?", "options": ["await", "async", "promise"], "correct": 1}],
                        "Fetch Data", "Create async fetcher", "async function", "async function f() { await fetch(); }"
                    )
                ]
            }
        ]
    }
    return [js_beg, js_int, js_adv]

def get_java_courses():
    # --- JAVA BEGINNER ---
    java_beg = {
        "course_id": "java_beginner",
        "language": "java",
        "level": "beginner",
        "course_title": "Java Fundamentals",
        "description": "Strongly typed object-oriented programming.",
        "created_at": datetime.utcnow(),
        "modules": [
            {
                "module_number": 1,
                "title": "Java Basics",
                "duration_minutes": 60,
                "lessons": [
                    create_lesson(
                        "java_beg_m1", "Hello World", "Main method structure.",
                        "## Structure\n\n```java\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hi\");\n  }\n}```",
                        [{"question": "Entry point method?", "options": ["start", "main", "init"], "correct": 1}],
                        "Print Hello", "Print to console", "System.out", "System.out.println(\"Hello\");"
                    )
                ]
            }
        ]
    }
    
    # --- JAVA INTERMEDIATE ---
    java_int = {
        "course_id": "java_intermediate",
        "language": "java",
        "level": "intermediate",
        "course_title": "Intermediate Java: Collections",
        "description": "Lists, Sets, and Maps.",
        "created_at": datetime.utcnow(),
        "modules": [
            {
                "module_number": 1,
                "title": "Collections Framework",
                "duration_minutes": 80,
                "lessons": [
                    create_lesson(
                        "java_int_m1", "ArrayList", "Dynamic arrays.",
                        "## ArrayList\n\n```java\nArrayList<String> list = new ArrayList<>();\nlist.add(\"A\");\n```",
                        [{"question": "Package for ArrayList?", "options": ["java.util", "java.io", "java.net"], "correct": 0}],
                        "Create List", "New Integer list", "ArrayList", "ArrayList<Integer> l = new ArrayList<>();"
                    )
                ]
            }
        ]
    }

    # --- JAVA ADVANCED ---
    java_adv = {
        "course_id": "java_advanced",
        "language": "java",
        "level": "advanced",
        "course_title": "Advanced Java: Concurrency",
        "description": "Multithreading and streams.",
        "created_at": datetime.utcnow(),
        "modules": [
            {
                "module_number": 1,
                "title": "Concurrency",
                "duration_minutes": 100,
                "lessons": [
                    create_lesson(
                        "java_adv_m1", "Threads", "Running parallel tasks.",
                        "## Threads\n\n```java\nThread t = new Thread(() -> System.out.println(\"Run\"));\nt.start();\n```",
                        [{"question": "Method to start thread?", "options": ["run()", "start()", "go()"], "correct": 1}],
                        "New Thread", "Create and start thread", "Thread t =", "Thread t = new Thread(); t.start();"
                    )
                ]
            }
        ]
    }
    return [java_beg, java_int, java_adv]

def seed_courses():
    print(f"Connecting to MongoDB at {MONGO_URI}...")
    client = MongoClient(MONGO_URI)
    db = client.get_database()
    master_courses = db.master_courses
    
    all_courses = []
    all_courses.extend(get_python_courses())
    all_courses.extend(get_js_courses())
    all_courses.extend(get_java_courses())
    
    print(f"Seeding {len(all_courses)} courses...")
    
    for course in all_courses:
        result = master_courses.update_one(
            {"course_id": course["course_id"]},
            {"$set": course},
            upsert=True
        )
        print(f"Processed {course['course_id']}: {'Updated' if result.matched_count else 'Inserted'}")

    print("Seeding complete!")

if __name__ == "__main__":
    seed_courses()
