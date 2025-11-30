from flask import Blueprint, jsonify, request, g
from app.services.db_service import db_service
from app.services.course_generator import course_generator
from app.middleware.auth import token_required
from bson import ObjectId
import datetime

onboarding_bp = Blueprint('onboarding', __name__)

@onboarding_bp.route('/profile', methods=['POST'])
@token_required
def save_profile():
    """Save student onboarding profile"""
    data = request.json or {}
    uid = g.current_user.get('uid')
    
    profile_data = {
        'uid': uid,
        'why_coding': data.get('why_coding'),
        'experience': data.get('experience'),
        'language': data.get('language'),
        'created_at': datetime.datetime.utcnow(),
        'course_generated': False
    }
    
    # Check if profile already exists
    profiles_collection = db_service.get_collection('student_profiles')
    existing = profiles_collection.find_one({'uid': uid})
    
    if existing:
        # Update existing profile
        profiles_collection.update_one(
            {'uid': uid},
            {'$set': profile_data}
        )
        profile_id = str(existing['_id'])
    else:
        # Create new profile
        result = profiles_collection.insert_one(profile_data)
        profile_id = str(result.inserted_id)
    
    return jsonify({
        'message': 'Profile saved successfully',
        'profile_id': profile_id
    }), 200

@onboarding_bp.route('/profile', methods=['GET'])
@token_required
def get_profile():
    """Get student profile"""
    uid = g.current_user.get('uid')
    
    profiles_collection = db_service.get_collection('student_profiles')
    profile = profiles_collection.find_one({'uid': uid})
    
    if not profile:
        return jsonify({'error': 'Profile not found'}), 404
    
    profile['_id'] = str(profile['_id'])
    return jsonify(profile), 200

@onboarding_bp.route('/generate-course', methods=['POST'])
@token_required
def generate_course():
    """Generate personalized course based on profile"""
    uid = g.current_user.get('uid')
    
    # Get student profile
    profiles_collection = db_service.get_collection('student_profiles')
    profile = profiles_collection.find_one({'uid': uid})
    
    if not profile:
        return jsonify({'error': 'Profile not found. Complete onboarding first.'}), 404
    
    # Generate course using AI
    course_data = course_generator.generate_course(profile)
    
    # Save generated course
    courses_collection = db_service.get_collection('courses')
    course_doc = {
        'uid': uid,
        'profile_id': str(profile['_id']),
        'course_title': course_data.get('course_title'),
        'modules': course_data.get('modules'),
        'created_at': datetime.datetime.utcnow(),
        'progress': {
            'current_module': 1,
            'completed_modules': [],
            'total_score': 0
        }
    }
    
    # Check if course already exists
    existing_course = courses_collection.find_one({'uid': uid})
    
    if existing_course:
        courses_collection.update_one(
            {'uid': uid},
            {'$set': course_doc}
        )
        course_id = str(existing_course['_id'])
    else:
        result = courses_collection.insert_one(course_doc)
        course_id = str(result.inserted_id)
    
    # Mark profile as having generated course
    profiles_collection.update_one(
        {'uid': uid},
        {'$set': {'course_generated': True}}
    )
    
    return jsonify({
        'message': 'Course generated successfully',
        'course_id': course_id,
        'course_title': course_data.get('course_title'),
        'total_modules': len(course_data.get('modules', []))
    }), 200

@onboarding_bp.route('/course', methods=['GET'])
@token_required
def get_course():
    """Get student's generated course"""
    uid = g.current_user.get('uid')
    
    courses_collection = db_service.get_collection('courses')
    course = courses_collection.find_one({'uid': uid})
    
    if not course:
        return jsonify({'error': 'No course found. Generate one first.'}), 404
    
    course['_id'] = str(course['_id'])
    return jsonify(course), 200

@onboarding_bp.route('/lessons/<lesson_id>/generate', methods=['POST'])
@token_required
def generate_lesson(lesson_id):
    """Generate content for a specific lesson on-demand"""
    uid = g.current_user.get('uid')
    data = request.json or {}
    
    lesson_title = data.get('lesson_title')
    module_title = data.get('module_title')
    language = data.get('language', 'Python')
    
    if not lesson_title or not module_title:
        return jsonify({'error': 'lesson_title and module_title required'}), 400
    
    try:
        # Generate lesson content using local LLM
        lesson_data = course_generator.generate_lesson_content(
            lesson_id=lesson_id,
            lesson_title=lesson_title,
            module_title=module_title,
            language=language
        )
        
        # Update course in database with generated lesson content
        courses_collection = db_service.get_collection('courses')
        course = courses_collection.find_one({'uid': uid})
        
        if course:
            # Find and update the lesson in the modules
            modules = course.get('modules', [])
            for module in modules:
                lessons = module.get('lessons', [])
                for i, lesson in enumerate(lessons):
                    if lesson.get('lesson_id') == lesson_id:
                        # Update lesson with generated content
                        lessons[i].update(lesson_data)
                        break
            
            # Save updated course
            courses_collection.update_one(
                {'uid': uid},
                {'$set': {'modules': modules}}
            )
        
        return jsonify({
            'message': 'Lesson content generated successfully',
            'lesson_data': lesson_data
        }), 200
        
    except Exception as e:
        print(f"Error generating lesson: {e}")
        return jsonify({'error': str(e)}), 500
