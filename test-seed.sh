#!/bin/bash

# Test script to verify the seeded database
# Make sure the server is running with seeded data before running this script

echo "Testing T-Shirt API with seeded data..."
echo ""

# Login with admin credentials
echo "1. Logging in with admin credentials..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@tshirt.com","password":"admin123"}')

TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "❌ Login failed. Make sure the server is running with seeded data."
  echo "Run: npm run start:seed"
  exit 1
fi

echo "✓ Login successful!"
echo ""

# Get all t-shirts
echo "2. Fetching all t-shirts..."
curl -s -X GET http://localhost:3000/api/tshirts \
  -H "Authorization: Bearer $TOKEN" | python3 -m json.tool

echo ""
echo "✓ Test complete!"
echo ""
echo "You can now use this token to test other endpoints:"
echo "Token: $TOKEN"
