import requests
import sys
import os
from datetime import datetime
import base64
from PIL import Image
import io

class SigVerifyAPITester:
    def __init__(self, base_url="https://signature-ai.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.verification_id = None

    def create_test_image(self, text="Test Signature", size=(200, 100)):
        """Create a simple test signature image"""
        img = Image.new('RGB', size, color='white')
        # Simple black rectangle to simulate signature
        for x in range(50, 150):
            for y in range(40, 60):
                img.putpixel((x, y), (0, 0, 0))
        
        # Convert to bytes
        img_bytes = io.BytesIO()
        img.save(img_bytes, format='PNG')
        img_bytes.seek(0)
        return img_bytes

    def run_test(self, name, method, endpoint, expected_status, data=None, files=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        headers = {}
        
        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers)
            elif method == 'POST':
                if files:
                    response = requests.post(url, files=files, headers=headers)
                else:
                    headers['Content-Type'] = 'application/json'
                    response = requests.post(url, json=data, headers=headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {response_data}")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        success, response = self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )
        return success

    def test_verify_signatures(self):
        """Test signature verification endpoint"""
        # Create two test images
        img1 = self.create_test_image("Signature 1")
        img2 = self.create_test_image("Signature 2")
        
        files = {
            'signature1': ('sig1.png', img1, 'image/png'),
            'signature2': ('sig2.png', img2, 'image/png')
        }
        
        success, response = self.run_test(
            "Signature Verification",
            "POST",
            "verify",
            200,
            files=files
        )
        
        if success and 'id' in response:
            self.verification_id = response['id']
            print(f"   Verification ID: {self.verification_id}")
            print(f"   Similarity Score: {response.get('similarity_score', 'N/A')}%")
            print(f"   Confidence Level: {response.get('confidence_level', 'N/A')}")
        
        return success

    def test_get_verifications(self):
        """Test getting verification history"""
        success, response = self.run_test(
            "Get Verification History",
            "GET",
            "verifications",
            200
        )
        
        if success:
            print(f"   Found {len(response)} verifications")
        
        return success

    def test_get_verification_detail(self):
        """Test getting specific verification detail"""
        if not self.verification_id:
            print("⚠️  Skipping verification detail test - no verification ID available")
            return True
        
        success, response = self.run_test(
            "Get Verification Detail",
            "GET",
            f"verifications/{self.verification_id}",
            200
        )
        
        if success:
            print(f"   Retrieved verification: {self.verification_id}")
            print(f"   Has signature data: {'signature1_data' in response and 'signature2_data' in response}")
        
        return success

    def test_invalid_verification(self):
        """Test verification with invalid data"""
        success, response = self.run_test(
            "Invalid Verification (No Files)",
            "POST",
            "verify",
            422  # FastAPI validation error
        )
        return success

def main():
    print("🚀 Starting SigVerify API Tests")
    print("=" * 50)
    
    # Setup
    tester = SigVerifyAPITester()
    
    # Run tests in order
    tests = [
        tester.test_root_endpoint,
        tester.test_verify_signatures,
        tester.test_get_verifications,
        tester.test_get_verification_detail,
        tester.test_invalid_verification
    ]
    
    for test in tests:
        try:
            test()
        except Exception as e:
            print(f"❌ Test failed with exception: {str(e)}")
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Tests Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("⚠️  Some tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())