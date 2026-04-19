# **App Name**: Confident Women Hub

## Core Features:

- User Onboarding & Lead Capture: Provide a landing page with an app description and a call-to-action leading to a form that captures the user's first name and email address for lead generation before accessing the quiz.
- Structured Self-Assessment Quiz: Present a multi-category self-assessment quiz using a Likert scale (1-5) for each statement, complete with a progress bar, 'Back' and 'Next' navigation buttons, and question indicator. All answers are autosaved to localStorage to maintain quiz progress.
- Dynamic Quiz Scoring Engine: Backend functionality to process quiz answers, calculate overall and per-category scores, and accurately map the user's overall score percentage to one of four energy states: Radiant, Energized, Balanced, or Needs Support.
- Immediate & Personalized Results Display: A dedicated results page displaying the user's overall score percentage, determined energy state, a breakdown of scores per category, short interpretative text, and call-to-action buttons for community or coaching.
- Automated Email Report Delivery Service: Utilize Nodemailer configured with Gmail SMTP to automatically send a personalized email report to the user upon quiz submission, detailing their overall score, energy state, category breakdown, and short tips based on their scores.
- Secure User Submission Database: Integration with Supabase to securely store all user submissions, including their name, email, raw answers, calculated scores, and submission timestamp for analytics and lead management.
- Adaptive & Accessible User Interface: Implement a fully responsive design using Tailwind CSS, ensuring optimal display and usability across all device sizes. Include large, accessible radio button tap targets for mobile, keyboard navigation for inputs, and proper ARIA labels.

## Style Guidelines:

- Primary color: A bold purple (#6B2BD9) evoking confidence and ambition, forming the foundation of the brand palette.
- Accent color: A vibrant pink (#FF6FB5) to highlight key elements, call-to-actions, and inject an energetic, positive feel.
- Background color: A soft, almost white with a hint of purple (#FBF8FF) to provide a clean and airy backdrop, allowing content and primary colors to stand out.
- Headline and body font: 'Poppins' (sans-serif) for a modern, geometric, and highly readable aesthetic across all text. Note: currently only Google Fonts are supported.
- Utilize clean, outline-style icons from Lucide React, ensuring visual consistency and complementing the minimal UI design.
- A minimal layout approach emphasizing clarity with ample negative space. Cards feature a rounded radius of 10-14px and a soft shadow (0 6px 18px rgba(98, 63, 234, 0.08)) to add depth without clutter. Key elements like the submit button are sticky on small screens.
- Subtle and purposeful transitions for user interactions and content changes, ensuring a smooth and pleasant user experience without distractions.