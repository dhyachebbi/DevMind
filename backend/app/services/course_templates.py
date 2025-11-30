"""
Predefined course templates to replace dynamic LLM generation for the syllabus.
This ensures instant loading and perfect structure.
"""

COURSE_TEMPLATES = {
    "python": {
        "beginner": {
            "course_title": "Python for Beginners: From Zero to Hero",
            "modules": [
                {
                    "module_number": 1,
                    "title": "Introduction to Python",
                    "duration_minutes": 45,
                    "lessons": [
                        {"lesson_id": "py_beg_m1_l1", "title": "Setting up Python & IDE", "description": "Install Python and VS Code"},
                        {"lesson_id": "py_beg_m1_l2", "title": "Your First Python Program", "description": "Hello World and basic syntax"},
                        {"lesson_id": "py_beg_m1_l3", "title": "Variables and Data Types", "description": "Strings, Integers, and Floats"}
                    ]
                },
                {
                    "module_number": 2,
                    "title": "Control Flow",
                    "duration_minutes": 60,
                    "lessons": [
                        {"lesson_id": "py_beg_m2_l1", "title": "If/Else Statements", "description": "Making decisions in code"},
                        {"lesson_id": "py_beg_m2_l2", "title": "For Loops", "description": "Iterating over sequences"},
                        {"lesson_id": "py_beg_m2_l3", "title": "While Loops", "description": "Repeating code while a condition is true"}
                    ]
                },
                {
                    "module_number": 3,
                    "title": "Functions and Modules",
                    "duration_minutes": 75,
                    "lessons": [
                        {"lesson_id": "py_beg_m3_l1", "title": "Defining Functions", "description": "Creating reusable code blocks"},
                        {"lesson_id": "py_beg_m3_l2", "title": "Parameters and Return Values", "description": "Passing data in and out"},
                        {"lesson_id": "py_beg_m3_l3", "title": "Importing Modules", "description": "Using Python's standard library"}
                    ]
                }
            ]
        },
        "intermediate": {
            "course_title": "Intermediate Python: Mastering the Craft",
            "modules": [
                {
                    "module_number": 1,
                    "title": "Object-Oriented Programming",
                    "duration_minutes": 90,
                    "lessons": [
                        {"lesson_id": "py_int_m1_l1", "title": "Classes and Objects", "description": "Blueprints and instances"},
                        {"lesson_id": "py_int_m1_l2", "title": "Inheritance", "description": "Extending classes"},
                        {"lesson_id": "py_int_m1_l3", "title": "Polymorphism", "description": "Flexible interfaces"}
                    ]
                },
                {
                    "module_number": 2,
                    "title": "Advanced Data Structures",
                    "duration_minutes": 80,
                    "lessons": [
                        {"lesson_id": "py_int_m2_l1", "title": "List Comprehensions", "description": "Concise list creation"},
                        {"lesson_id": "py_int_m2_l2", "title": "Generators", "description": "Lazy evaluation"},
                        {"lesson_id": "py_int_m2_l3", "title": "Decorators", "description": "Modifying function behavior"}
                    ]
                }
            ]
        }
    },
    "javascript": {
        "beginner": {
            "course_title": "JavaScript Basics: Web Development Foundation",
            "modules": [
                {
                    "module_number": 1,
                    "title": "JS Fundamentals",
                    "duration_minutes": 50,
                    "lessons": [
                        {"lesson_id": "js_beg_m1_l1", "title": "Variables (let, const, var)", "description": "Storing data"},
                        {"lesson_id": "js_beg_m1_l2", "title": "Data Types", "description": "Strings, Numbers, Booleans"},
                        {"lesson_id": "js_beg_m1_l3", "title": "Operators", "description": "Arithmetic and Logic"}
                    ]
                },
                {
                    "module_number": 2,
                    "title": "Control Flow & Functions",
                    "duration_minutes": 60,
                    "lessons": [
                        {"lesson_id": "js_beg_m2_l1", "title": "Conditionals", "description": "If/Else and Switch"},
                        {"lesson_id": "js_beg_m2_l2", "title": "Loops", "description": "For and While loops"},
                        {"lesson_id": "js_beg_m2_l3", "title": "Functions", "description": "Arrow functions and declarations"}
                    ]
                }
            ]
        }
    }
}

def get_template(language, level):
    """Retrieve a course template safely"""
    lang_key = language.lower()
    level_key = level.lower()
    
    # Default to beginner if level not found
    if level_key not in ['beginner', 'intermediate', 'advanced']:
        level_key = 'beginner'
        
    # Default to Python if language not found
    if lang_key not in COURSE_TEMPLATES:
        lang_key = 'python'
        
    # Get specific template or fallback to beginner
    return COURSE_TEMPLATES.get(lang_key, {}).get(level_key, COURSE_TEMPLATES['python']['beginner'])
