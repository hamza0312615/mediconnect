# 🏥 MediConnect AI

MediConnect AI is a Smart Doctor Connect Platform designed specifically for Pakistan. It leverages Artificial Intelligence to match patients with the right medical specialists based on their symptoms, location, and consultation preferences.

## 🚀 Key Features
- **Intelligent AI Matching**: Describe your symptoms to the Gemini-powered Chatbot, and it will instantly recommend the best PMDC-verified doctors.
- **Conflict-Free Scheduling**: Advanced booking system that checks for real-time doctor availability and prevents double-booking.
- **Direct Email Confirmations**: Seamlessly integrated with Formspree to dispatch instant appointment confirmation emails to patients.
- **Unified Authentication**: A beautiful, single-flow login and signup system for both Patients and Doctors.
- **Premium UI/UX**: Built with Tailwind CSS, Framer Motion, and Glassmorphism aesthetics for a highly responsive, modern experience.

---

## 🏗️ System Architecture

Below is the high-level architecture diagram of the MediConnect AI platform:

```mermaid
graph TD
    %% Define Styles
    classDef user fill:#2563eb,stroke:#1e40af,stroke-width:2px,color:#fff
    classDef frontend fill:#ecfdf5,stroke:#10b981,stroke-width:2px
    classDef component fill:#fff,stroke:#cbd5e1,stroke-width:2px
    classDef storage fill:#fef3c7,stroke:#f59e0b,stroke-width:2px
    classDef external fill:#f3e8ff,stroke:#a855f7,stroke-width:2px

    %% Users
    Patient[🙋‍♂️ Patient]:::user
    Doctor[👨‍⚕️ Doctor]:::user

    %% Frontend App
    subgraph Frontend [Vite + React.js Application]
        Router[React Router DOM]:::component
        
        subgraph Pages [UI Pages]
            Auth[Auth / Login]:::component
            Home[Home & Dashboard]:::component
            Search[Find Doctor]:::component
            Profile[Doctor Profile]:::component
        end

        subgraph Modules [Core Modules]
            BookingLogic[Scheduling Engine]:::component
            AI_Engine[Gemini Interface]:::component
        end
    end

    %% Storage & APIs
    LocalStorage[(Local Storage Data Store)]:::storage
    GeminiAPI[🤖 Google Gemini API]:::external
    Formspree[📧 Formspree Email API]:::external

    %% Relationships
    Patient -->|Browses & Books| Router
    Doctor -->|Manages Profile| Router
    
    Router --> Pages
    Pages --> Modules

    %% Data Flow
    Auth -.->|Reads/Writes| LocalStorage
    Search -.->|Queries Doctors| LocalStorage
    BookingLogic -.->|Checks Availability| LocalStorage
    
    %% External API Flow
    AI_Engine <-->|Analyzes Symptoms| GeminiAPI
    BookingLogic -->|Triggers Email| Formspree
```

---

## 🛠️ Technology Stack
- **Frontend Framework**: React.js (Vite)
- **Styling**: Tailwind CSS & Vanilla CSS (Glassmorphism)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Data Persistence**: LocalStorage (MVP Database simulation)
- **AI Integration**: Google Gemini API
- **Email Delivery**: Formspree API

## ⚙️ Local Development Setup

1. **Clone the repository** (if pushed to GitHub) or navigate to the project directory.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add your Gemini API Key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173`.

---
*Built with ❤️ for a healthier, smarter tomorrow.*
