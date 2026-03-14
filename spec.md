# Blood Donors App

## Current State
New project, no existing code.

## Requested Changes (Diff)

### Add
- Donor registration form (name, blood type, phone number, city)
- Donor listing page showing all registered donors
- Search/filter donors by blood type
- View donor contact details

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: Store donor records with fields: id, name, bloodType, phone, city, registeredAt
2. Backend APIs: registerDonor, getDonors, getDonorsByBloodType
3. Frontend: Two views -- Donor List (with blood type filter) and Register as Donor form
4. Blood types: A+, A-, B+, B-, AB+, AB-, O+, O-
