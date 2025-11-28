import requests
import json

BASE_URL = 'http://127.0.0.1:5000/api'
AUTH_URL = f'{BASE_URL}/auth'
USER_URL = f'{BASE_URL}/user'

def test_health():
    try:
        response = requests.get('http://127.0.0.1:5000/')
        print(f"Health Check: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"Health Check Failed: {e}")

def test_local_auth():
    email = "testuser@example.com"
    password = "password123"

    # 1. Register
    print("\n--- Testing Registration ---")
    payload = {'email': email, 'password': password}
    response = requests.post(f'{AUTH_URL}/register', json=payload)
    print(f"Register Status: {response.status_code}")
    print(f"Register Response: {response.json()}")
    
    if response.status_code == 400 and "User already exists" in response.text:
        print("(User already exists, proceeding to login)")

    # 2. Login
    print("\n--- Testing Login ---")
    response = requests.post(f'{AUTH_URL}/login-local', json=payload)
    print(f"Login Status: {response.status_code}")
    data = response.json()
    print(f"Login Response: {data}")

    if response.status_code == 200:
        token = data.get('token')
        uid = data.get('uid')
        
        # 3. Get Profile
        print("\n--- Testing Get Profile ---")
        # Note: In a real app you'd send the token in headers, but our current implementation 
        # of get_profile just takes UID in URL and doesn't strictly enforce header check yet 
        # (middleware was commented out in tutor_routes, and user_routes is public for now).
        # We will just test the endpoint availability.
        response = requests.get(f'{USER_URL}/{uid}')
        print(f"Profile Status: {response.status_code}")
        print(f"Profile Response: {response.json()}")

if __name__ == "__main__":
    test_health()
    test_local_auth()
