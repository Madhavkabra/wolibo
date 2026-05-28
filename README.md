# Woliba - User Registration Flow

A multi-step user registration web application built for the **Woliba** wellness platform. The app implements an 8-step registration wizard with form validation, OTP verification, wellness interest selection, and wellbeing pillar goal setting.

**Live Demo:** [https://wolibo.vercel.app](https://wolibo.vercel.app)

---

## App Overview

The application guides new users through a complete registration flow:


| Step | Screen               | Description                                               |
| ---- | -------------------- | --------------------------------------------------------- |
| 1    | Company Verification | Verify company name and password                          |
| 2    | User Details         | Enter email, first name, last name (company pre-filled)   |
| 3    | OTP Verification     | 6-digit OTP sent to email, 3-min resend timer             |
| 4    | Profile Confirmation | Review/edit name, view email and company (read-only)      |
| 5    | Login Credentials    | Set password, birthday, phone number, accept terms        |
| 6    | Wellness Interests   | Select wellness interests from categorized accordion list |
| 7    | Wellbeing Pillars    | Select exactly 3 wellbeing pillar goals (ordered 1-2-3)   |
| 8    | Welcome              | Loader animation followed by success screen               |


Additional pages: **Terms of Use** (`/terms`) and **Contact Us** (`/contact`)

---

## Tech Stack


| Technology       | Version | Purpose                                      |
| ---------------- | ------- | -------------------------------------------- |
| React.js         | 19.x    | UI framework (Functional Components + Hooks) |
| Redux Toolkit    | 2.x     | Global state management                      |
| React Router DOM | 7.x     | Client-side routing                          |
| Axios            | 1.x     | HTTP client for API calls                    |
| Tailwind CSS     | 3.x     | Utility-first CSS framework                  |
| Vite             | 8.x     | Build tool and dev server                    |


---

## Setup Instructions

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/wolibo.git
cd wolibo

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## Folder Structure

```
src/
├── api/
│   └── axios.js                  # Axios instance with base URL and interceptors
├── assets/
│   ├── Background.png            # Auth pages background image
│   ├── Logo.svg                  # Woliba logo
│   ├── lastSVG.svg               # Welcome screen illustration
│   └── Loader scrren GIF.mp4     # Loading animation video
├── components/
│   ├── AuthLayout.jsx            # Shared layout (background, logo, language, footer)
│   ├── Button.jsx                # Reusable button (enabled/disabled states)
│   ├── DatePicker.jsx            # Custom calendar modal with month/year dropdowns
│   ├── ErrorBoundary.jsx         # React error boundary for crash recovery
│   ├── Input.jsx                 # Reusable input (text, email, password, tel)
│   ├── Step1CompanyVerify.jsx    # Company name + password verification
│   ├── Step2UserDetails.jsx      # Email, name, company details
│   ├── Step3OtpVerify.jsx        # 6-digit OTP with auto-focus and timer
│   ├── Step4UserProfile.jsx      # Profile confirmation (editable name)
│   ├── Step5Credentials.jsx      # Password, birthday, phone, terms
│   ├── Step6Interests.jsx        # Wellness interests accordion + chips
│   ├── Step7Pillars.jsx          # Wellbeing pillars grid (select 3)
│   └── Step8Welcome.jsx          # Loader + welcome success screen
├── pages/
│   ├── Registration.jsx          # Step container (renders current step)
│   ├── Terms.jsx                 # Terms of Use page
│   └── Contact.jsx               # Contact Us page
├── redux/
│   ├── slices/
│   │   └── registrationSlice.js  # Registration state, actions, localStorage persistence
│   └── store.js                  # Redux store with localStorage sync
├── routes/
│   └── AppRouter.jsx             # React Router config (/, /terms, /contact)
├── services/
│   └── registrationService.js    # API service functions
├── utils/
│   ├── wellbeingPillars.js       # 12 wellbeing pillar options
│   └── wellnessInterests.js      # 8 categories of wellness interests
├── App.jsx                       # Root component with RouterProvider
├── main.jsx                      # Entry point with Provider + ErrorBoundary
└── index.css                     # Tailwind directives + Lato font
```

---

## Key Features

### State Management

- **Redux Toolkit** manages all registration data across steps
- **localStorage persistence** -- form state survives page refresh (sensitive fields like passwords are excluded from storage)
- Step navigation via Redux `currentStep` dispatch

### Form Validation

- Email regex validation (custom, not browser default)
- Name fields: letters and spaces only (no numbers or special characters)
- Password: minimum 8 characters, at least 1 uppercase letter, at least 1 number
- Confirm password: must match
- Required field checks on all steps
- Custom error state UI: red border + error message below field

### OTP Verification

- 6-digit input with auto-focus to next field on entry
- Backspace navigates to previous field
- Paste support (paste full OTP)
- 3-minute countdown timer (persists across refresh via timestamp)
- Resend OTP button appears after timer expires, restarts 3-min timer on click

### Reusable Components

- **Button** -- enabled (#DA6C74) / disabled (#EFEFEF) states, accepts children
- **Input** -- supports text, email, password (with eye toggle), tel types; error state with red border
- **DatePicker** -- custom-built calendar modal with month/year dropdown selection
- **ErrorBoundary** -- catches render errors, shows recovery UI
- **AuthLayout** -- shared layout with background image, logo, language selector, footer

### UI/UX

- Figma-accurate design with Lato font (400, 700 weights)
- Primary color: `#DA6C74`
- Custom calendar, accordion, chip, and checkbox components
- Loader animation (video) on registration completion
- Welcome screen with colorful gradient blobs (green, yellow, blue)
- Responsive containers with `maxWidth: 100%`

---

## API Integration

### Base URL

```
https://dev.woliba.io/v1
```

### Endpoints Used


| Endpoint                               | Method | Step                        |
| -------------------------------------- | ------ | --------------------------- |
| `/verify-by-company-name-and-password` | POST   | Step 1                      |
| `/save-user-details-and-send-otp`      | POST   | Step 2                      |
| `/verify-otp-for-user-registration`    | POST   | Step 3                      |
| `/send-otp-for-user-registration`      | POST   | Step 3 (resend)             |
| `/user-registration`                   | POST   | Step 8                      |
| `/get-wellbeing-pillars/{language_id}` | GET    | Step 7 (hardcoded fallback) |
| `/viewWellnessInterest`                | GET    | Step 6 (hardcoded fallback) |


### CORS Issue

All API calls are currently **commented out** and replaced with mock responses. The Woliba dev API (`dev.woliba.io`) does not include CORS headers for any localhost origin. Tested and confirmed CORS blocked on:

- `localhost:3000`
- `localhost:3001`
- `localhost:5000`
- `localhost:5173`
- `localhost:8000`
- `localhost:8080`
- `localhost:8888`

The API calls are fully written and ready to uncomment once the backend enables CORS for the frontend origin. Search for `// TODO: Uncomment when CORS is resolved` in the codebase to find all commented API calls.

---

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Framework: Vite, Build command: `npm run build`, Output: `dist`
4. Deploy

The `vercel.json` file handles client-side routing rewrites:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Other Platforms

- **Netlify**: Add `_redirects` file in `public/` with `/* /index.html 200`
- **Firebase Hosting**: Configure `firebase.json` rewrites
- **Render**: Set build command and publish directory

---

## Assumptions

1. **CORS will be resolved server-side** -- all API integrations are complete in code but use mock responses due to CORS restrictions on every localhost port
2. **Wellness interests and wellbeing pillars are hardcoded** -- API endpoints exist but are also CORS-blocked; data is hardcoded locally as allowed by the objective document
3. **No magic link flow** -- Step 4 (profile confirmation) is reached after OTP verification instead of via email magic link
4. **Language selector is UI-only** -- the dropdown is functional but no i18n translation is implemented (all text is English)
5. **Assessment contact email** `shubham.pardeshi@woliba.com` from the objective document does not exist / is not reachable

---

## Timeline

- **Timeline followed**: 48 Hours

