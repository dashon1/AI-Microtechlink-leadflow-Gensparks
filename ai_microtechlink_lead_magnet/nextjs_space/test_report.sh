#!/bin/bash

# Test the lead processing endpoint
curl -X POST http://localhost:3000/api/submit-lead \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "name": "Test User",
    "title": "County Manager",
    "county": "Test County",
    "details": "We need help with automating our permit processing system"
  }'
