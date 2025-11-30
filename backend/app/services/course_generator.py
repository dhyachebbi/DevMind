import requests
from flask import current_app
import json
from datetime import datetime
from app.services.course_templates import get_template
from app.services.db_service import db_service

class CourseGenerator:
    def _call_local_llm(self, prompt):
        """Call local LM Studio API with JSON schema"""
        url = "http://localhost:1234/v1/chat/completions"
        headers = {"Content-Type": "application/json"}
        
        # JSON Schema for syllabus (lightweight structure)
        syllabus_schema = {
            "type": "json_schema",
            "json_schema": {
                "name": "course_syllabus",
                "strict": True,
                "schema": {
                    "type": "object",
                    "properties": {
                        "course_title": {"type": "string"},
                        "modules": {
                            "type": "array",
                            "items": {
                                "type": "object",
                                "properties": {
                                    "module_number": {"type": "integer"},
                                    "title": {"type": "string"},
                                    "duration_minutes": {"type": "integer"},
                                    "lessons": {
                                        "type": "array",
                                        "items": {
                                            "type": "object",
                                            "properties": {
                                                "lesson_id": {"type": "string"},
                                                "title": {"type": "string"},
                                                "description": {"type": "string"}
                                            },
                                            "required": ["lesson_id", "title", "description"],
                                            "additionalProperties": False
                                        }
                                    }
                                },
                                "required": ["module_number", "title", "duration_minutes", "lessons"],
                                "additionalProperties": False
                            }
                        }
                    },
                    "required": ["course_title", "modules"],
                    "additionalProperties": False
                }
            }
        }
        
        payload = {
            "messages": [
                {
                    "role": "system",
                    "content": "You are a JSON API. Return ONLY valid JSON. No explanations, no markdown, no text outside the JSON object."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            "temperature": 0.7,
            "max_tokens": -1,
            "stream": False,
            "response_format": syllabus_schema
        }
        
        try:
            response = requests.post(url, headers=headers, json=payload, timeout=300)
            response.raise_for_status()
            result = response.json()
            content = result['choices'][0]['message']['content']
            
            # Robust JSON extraction
            content = content.strip()
            # Remove markdown code blocks if present
            if content.startswith('```'):
                content = content.split('```')[1]
                if content.startswith('json'):
                    content = content[4:]
            
            # Find JSON boundaries
            start = content.find('{')
            end = content.rfind('}')
            if start != -1 and end != -1:
                content = content[start:end+1]
            
            return content
        except requests.exceptions.RequestException as e:
            print(f"Error calling local LLM: {e}")
            raise e
    
    def _build_syllabus_prompt(self, profile):
        """Build prompt for generating course syllabus (structure only)"""
        experience_map = {
            'none': 'complete beginner with no coding experience',
            'basic': 'student with basic understanding of programming concepts',
            'projects': 'intermediate developer who has built some projects',
            'professional': 'working professional looking to upskill'
        }
        
        why_map = {
            'career': 'to launch a professional career in software development',
            'job': 'to advance in their current job and automate tasks',
            'change_stack': 'to transition to a new technology stack',
            'studies': 'to excel in their academic studies',
            'fun': 'for personal enrichment and fun',
            'other': 'for personal goals'
        }
        
        exp_level = experience_map.get(profile.get('experience', 'none'), 'beginner')
        motivation = why_map.get(profile.get('why_coding', 'other'), 'to learn programming')
        language = profile.get('language', 'python').capitalize()
        
        prompt = f"""Create a course syllabus for {language} for a {exp_level} who wants {motivation}.

CRITICAL INSTRUCTIONS:
1. Return ONLY a JSON object
2. NO markdown, NO code blocks, NO explanations
3. Start with {{ and end with }}
4. Create 5-7 modules with 6-8 lessons each
5. Each lesson needs: lesson_id (format: m1_l1), title, description

JSON STRUCTURE:
{{
  "course_title": "string",
  "modules": [
    {{
      "module_number": 1,
      "title": "string",
      "duration_minutes": 60,
      "lessons": [
        {{
          "lesson_id": "m1_l1",
          "title": "string",
          "description": "string"
        }}
      ]
    }}
  ]
}}

RETURN ONLY THE JSON OBJECT NOW:"""
        
        return prompt
    
    def generate_lesson_content(self, lesson_id, lesson_title, module_title, language):
        """
        Generate full content for a single lesson (Step 2)
        Called when user accesses a lesson for the first time
        """
        try:
            print(f"Generating content for lesson: {lesson_id}")
            
            prompt = f"""You are an expert {language} coding instructor.
Generate COMPLETE content for this lesson:

Module: {module_title}
Lesson: {lesson_title}

Include:
1. Detailed content (2-3 paragraphs) with markdown formatting
2. Code examples in {language}
3. A quiz with 3 multiple-choice questions
4. 1 practical exercise with starter code and solution

Return ONLY valid JSON in this EXACT format:
{{
  "lesson_id": "{lesson_id}",
  "title": "{lesson_title}",
  "description": "Brief description",
  "content": "## Topic\\n\\nDetailed explanation...\\n\\n```{language.lower()}\\ncode example\\n```",
  "quiz": {{
    "questions": [
      {{
        "question": "Question text?",
        "options": ["A", "B", "C", "D"],
        "correct": 0
      }}
    ]
  }},
  "exercises": [
    {{
      "title": "Exercise title",
      "description": "Instructions",
      "starter_code": "# Code here",
      "solution": "# Solution"
    }}
  ]
}}

Return ONLY the JSON."""
            
            response = self._call_local_llm(prompt)
            lesson_data = json.loads(response)
            
            print(f"Lesson content generated for {lesson_id}")
            return lesson_data
            
        except Exception as e:
            print(f"Error generating lesson content: {e}")
            raise e
    
    def _build_course_prompt(self, profile):
        """Build personalized prompt based on profile"""
        
        experience_map = {
            'none': 'complete beginner with no coding experience',
            'basic': 'student with basic understanding of programming concepts',
            'projects': 'intermediate developer who has built some projects',
            'professional': 'working professional looking to upskill'
        }
        
        why_map = {
            'career': 'to launch a professional career in software development',
            'job': 'to advance in their current job and automate tasks',
            'change_stack': 'to transition to a new technology stack',
            'studies': 'to excel in their academic studies',
            'fun': 'for personal enrichment and fun',
            'other': 'for personal goals'
        }
        
        exp_level = experience_map.get(profile.get('experience', 'none'), 'beginner')
        motivation = why_map.get(profile.get('why_coding', 'other'), 'to learn programming')
        language = profile.get('language', 'python').capitalize()
        
        prompt = f"""You are an expert senior coding instructor and curriculum developer. 
Create a comprehensive, high-quality, personalized {language} course for a {exp_level} who wants {motivation}.

The course must be practical, engaging, and pedagogically structured.

Requirements:
1. Create EXACTLY 3-4 Modules of progressive difficulty.
2. Each module MUST have EXACTLY 4-5 lessons (chapters).
3. The 'content' field of each lesson must be detailed (2-3 paragraphs) using Markdown. It MUST include:
   - Clear conceptual explanations.
   - **Code examples** in {language} to illustrate the concept.
4. **CRITICAL**: Each lesson must have its own Quiz (3 questions) and 1 Practical Exercise.

IMPORTANT: Return ONLY valid JSON.
Do NOT use markdown code blocks (e.g., ```json).
Do NOT include any introductory or concluding text.
Just the raw JSON string starting with {{ and ending with }}.

Ensure the JSON is NOT truncated.
Ensure you generate ALL lessons for EACH module. Do not summarize.

Return the response in this EXACT JSON format:
{{
  "course_title": "Engaging Course Title Here",
  "modules": [
    {{
      "module_number": 1,
      "title": "Module Title",
      "duration_minutes": 60,
      "lessons": [
        {{
          "title": "Lesson Title",
          "description": "Brief overview",
          "content": "## Concept\\n\\nExplanation...\\n\\n```python\\ncode\\n```",
          "quiz": {{
            "questions": [
              {{
                "question": "Question?",
                "options": ["A", "B", "C", "D"],
                "correct": 0
              }}
            ]
          }},
          "exercises": [
            {{
              "title": "Exercise Title",
              "description": "Instructions",
              "starter_code": "# Code",
              "solution": "# Solution"
            }}
          ]
        }}
      ]
    }}
  ]
}}

Return ONLY the JSON."""
        
        return prompt
    
    def _parse_course_response(self, response_text, language):
        """Parse AI response to structured format"""
        try:
            # Try to extract JSON from response
            json_text = response_text.strip()
            
            # Clean up common JSON issues
            # Robust JSON extraction: Find the first '{' and the last '}'
            start_idx = json_text.find('{')
            end_idx = json_text.rfind('}')
            
            if start_idx != -1 and end_idx != -1 and end_idx > start_idx:
                json_text = json_text[start_idx:end_idx+1]
            
            # 2. Escape unescaped newlines in strings (common issue with AI JSON)
            # This is a simple heuristic: if we see a newline that isn't properly escaped, escape it
            # But standard json.loads handles \n if it's a real newline character in the string.
            # The issue is usually unescaped double quotes inside the content string.
            
            # 3. Replace smart quotes
            json_text = json_text.replace('"', '"').replace('"', '"')
            json_text = json_text.replace("'", "'").replace("'", "'")
            
            # 4. Try to parse with strict=False
            try:
                course_data = json.loads(json_text, strict=False)
            except json.JSONDecodeError:
                # Fallback: Try to use a more aggressive cleanup for control characters
                import re
                # Remove control characters
                json_text = re.sub(r'[\x00-\x1f\x7f-\x9f]', '', json_text)
                course_data = json.loads(json_text, strict=False)
            
            # Validate required fields
            if 'modules' in course_data and isinstance(course_data['modules'], list):
                return course_data
            else:
                raise ValueError("Invalid course structure")
            
        except json.JSONDecodeError as e:
            print(f"JSON decode error: {e}")
            # Print first 500 chars to debug
            print(f"Problematic JSON start: {json_text[:500]}...")
            return self._get_default_course(language)
        except Exception as e:
            print(f"Error parsing course response: {e}")
            return self._get_default_course(language)
    
    def generate_course(self, profile):
        """
        Assign a pre-made Master Course to the user.
        No generation, just cloning from master_courses collection.
        """
        try:
            print(f"--- Assigning Course for {profile.get('language')} ---")
            
            # Extract profile data
            language = profile.get('language', 'python').lower()
            experience = profile.get('experience', 'none')
            
            # Map experience to level
            level_map = {
                'none': 'beginner',
                'basic': 'beginner',
                'projects': 'intermediate',
                'professional': 'advanced'
            }
            level = level_map.get(experience, 'beginner')
            
            # Construct course_id (e.g., python_beginner)
            course_id = f"{language}_{level}"
            print(f"Looking for master course: {course_id}")
            
            # Fetch from DB
            master_course = db_service.db.master_courses.find_one({"course_id": course_id})
            
            if not master_course:
                print(f"Master course {course_id} not found, falling back to python_beginner")
                master_course = db_service.db.master_courses.find_one({"course_id": "python_beginner"})
                
            if not master_course:
                raise Exception("No master courses found in DB. Please run seed_courses_expanded.py")

            # Remove _id to allow insertion as new document
            master_course.pop('_id', None)
            
            # Add user-specific fields
            master_course['user_id'] = profile.get('user_id')
            master_course['status'] = 'in_progress'
            master_course['assigned_at'] = datetime.utcnow()
            
            print(f"Course assigned: {master_course.get('course_title')}")
            return master_course
            
        except Exception as e:
            print(f"Error assigning course: {e}")
            # Fallback to empty structure if critical failure
            return {"error": str(e)}
    
    def _get_default_course(self, language):
        """Fallback course if AI fails"""
        lang = language.capitalize()
        
        return {
            "course_title": f"{lang} Fundamentals",
            "modules": [
                {
                    "module_number": 1,
                    "title": f"Getting Started with {lang}",
                    "duration_minutes": 45,
                    "lessons": [
                        {
                            "title": "Introduction",
                            "description": f"Welcome to {lang}",
                            "content": f"This is your introduction to {lang} programming."
                        },
                        {
                            "title": "Your First Program",
                            "description": "Write your first program",
                            "content": f"Let's write your first {lang} program."
                        }
                    ]
                }
            ]
        }

course_generator = CourseGenerator()
