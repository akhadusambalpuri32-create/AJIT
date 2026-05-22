# NEXSUN CORE - Project Guidelines

## Business Context
- Business: NEXSUN CORE - Solar Provide & Services
- Focus: Odisha Solar Market (PM Surya Ghar Yojana)
- Admin: nexsuncore@gmail.com, akhadusambalpuri32@gmail.com

## Technical Notes
- **Calculator Logic**: Implemented in `src/lib/calculatorLogic.ts`. Based on ₹7/unit avg in Odisha and 1kW ~ 120 units/month.
- **Subsidy**: Max ₹78k (Central) + ₹60k (State) = ₹1.38 Lakh.
- **Leads**: Firestore collection `leads`. Admin can update status to "New", "Contacted", "Site Survey Done", "Installed".
- **PWA**: Manifest and basic Service Worker implemented.

## Deployment
- Firebase project is provisioned. 
- Firestore rules deployed with "Master Gate" pattern.
