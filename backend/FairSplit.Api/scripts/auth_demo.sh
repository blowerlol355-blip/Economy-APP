#!/usr/bin/env bash
set -euo pipefail

BASE_URL="http://localhost:5000/api/auth"

EMAIL="demo.user@example.com"
PASSWORD="DemoPass!123"
NAME="Demo User"

# Try to register first
DTO=$(cat <<EOF
{
  "email": "$EMAIL", 
  "password": "$PASSWORD", 
  "name": "$NAME"
}
EOF
)

RESPONSE=$(curl -s -X POST -H "Content-Type: application/json" -d "$DTO" "$BASE_URL/register" )
if echo "$RESPONSE" | grep -q '"Token"\|"token"'; then
  TOKEN=$(echo "$RESPONSE" | jq -r '.Token // .token')
  USER=$(echo "$RESPONSE" | jq -r '.User // .user')
  echo "Registered as: $USER"
else
  echo "Registration response: $RESPONSE"
fi

# If no token yet, try login
if [ -z "${TOKEN:-}" ]; then
  LOGIN='{ "email": "'$EMAIL'", "password": "'$PASSWORD'" }'
  RESPONSE=$(curl -s -X POST -H "Content-Type: application/json" -d "$LOGIN" "$BASE_URL/login")
  TOKEN=$(echo "$RESPONSE" | jq -r '.Token // .token')
  USER=$(echo "$RESPONSE" | jq -r '.User // .user')
  if [ -z "$TOKEN" ] || [ "$TOKEN" == "null" ]; then
    echo "Login failed: $RESPONSE"; exit 1
  fi
  echo "Logged in as: $USER"
fi

echo "Saving token to token.txt"
echo "$TOKEN" > token.txt

echo "Fetching current user (me) ..."
ME=$(curl -s -H "Authorization: Bearer $TOKEN" "$BASE_URL/me")
echo "Me: $ME"
