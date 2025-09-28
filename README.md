# Social Support Application

A multi-step form application for government social support applications. Built as part of a frontend development assignment.

## Features

- 3-step wizard form (Personal Info → Family/Financial → Situation Description)
- English and Arabic language support
- AI writing assistance for situation descriptions
- Form validation and auto-save
- Responsive design

## Tech Stack

- React + TypeScript
- Material-UI for components
- React Hook Form for form handling
- React-i18next for translations

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:5173

## AI Features (Optional)

To enable AI writing assistance, add your OpenAI API key:

1. Copy `.env.example` to `.env.local`
2. Add your API key:
```
VITE_OPENAI_API_KEY=your_api_key_here
```