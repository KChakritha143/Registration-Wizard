# Registration Wizard

A modern multi-step onboarding wizard built using React and Vite. This project demonstrates advanced state management, real-time form validation, conditional rendering, and user-friendly onboarding flow commonly used in SaaS and FinTech applications.

---

## Features

- Multi-step form workflow
- Centralized state management using lifted state
- Persistent form data between steps
- Real-time validation using regex
- Email format validation
- Password length validation
- Confirm password matching
- Dynamic progress indicator
- Show/Hide password toggle
- Review and submit screen
- Success confirmation UI
- Responsive and modern UI design

---

## Tech Stack

- React.js
- Vite
- JavaScript
- CSS

---

## Project Structure

```bash
registration/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Progress.jsx
│   │   ├── Step1.jsx
│   │   ├── Step2.jsx
│   │   ├── Step3.jsx
│   │   └── Success.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── style.css
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/KChakritha143/Registration-Wizard.git
```

Navigate to project directory:

```bash
cd Registration-Wizard/registration
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## Validation Rules

### Step 1
- First Name required
- Last Name required
- Date of Birth required

### Step 2
- Email must contain `@`
- Password minimum 8 characters
- Confirm Password must match Password

---

## Application Flow

1. User enters personal information
2. User enters account details
3. Review all entered information
4. Submit final payload
5. Success screen displayed

---

## Learning Outcomes

This project demonstrates:

- Component-based architecture
- State lifting in React
- Controlled form handling
- Dynamic UI rendering
- Form validation logic
- Navigation between views
- Modern onboarding UX patterns

---

## Future Improvements

- Backend integration
- API submission
- Local storage persistence
- Dark mode support
- Animations and transitions
- Mobile optimization

---

## Live URL
https://vercel.com/kchakritha143s-projects/registration-wizard/2dT61HC71BazdLz7wnDEcdhu599Y

## Screenshots

### Step-01 : Personal Information
<img width="1916" height="1080" alt="Screenshot 2026-05-24 224038" src="https://github.com/user-attachments/assets/060d142b-744c-4a48-b236-7c0b5513876b" />

### Step-02 : Account Details
<img width="1919" height="1029" alt="Screenshot 2026-05-24 224117" src="https://github.com/user-attachments/assets/a4c14d6c-1782-424b-b807-834e9e430287" />

### Step-03 : Review Details
<img width="1919" height="1037" alt="Screenshot 2026-05-24 224135" src="https://github.com/user-attachments/assets/7011eea1-eea4-4d96-b055-566374201564" />

### Success page
<img width="1912" height="1083" alt="Screenshot 2026-05-24 224149" src="https://github.com/user-attachments/assets/16b1267b-00d0-4028-b761-fc1af4df26dd" />
