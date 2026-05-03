# AI Learning Assistant

A full-stack web application that leverages generative AI to create structured, grade-appropriate educational content. Users can input a topic and their grade level, and the system dynamically generates a simplified summary, key learning points, and an interactive multiple-choice quiz.

## 📸 Project Screenshots

### The Input Form
![Input Form](./public/app-input.png)

### AI-Generated Lesson
![Lesson Output](./public/app-lesson.png)

### Interactive Quiz & Smart Grading
![Quiz and Score](./public/app-quiz.png)

## 🚀 Features
- **Dynamic AI Generation:** Uses Google's Gemini AI to synthesize educational content on demand.
- **Custom Paraphrasing Layer:** Automatically simplifies complex topics to match the cognitive level of the selected grade.
- **Interactive Quiz Engine:** Validates learning with an immediate, stateful multiple-choice quiz featuring real-time visual feedback and score calculation.
- **Robust Data Processing:** Implements a custom extraction and validation layer to guarantee the AI returns strict, unbreakable JSON structures.
- **Modern UI/UX:** Built with a premium "cyber-noir" aesthetic using Tailwind CSS, featuring loading states, error handling, and responsive design.

## 🛠 Tech Stack
- **Frontend:** Next.js (App Router), React, Tailwind CSS
- **Backend:** Next.js Route Handlers (Serverless API)
- **AI Integration:** Google Generative AI SDK (`gemini-flash-latest`)

## ⚙️ Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/ai-learning-assistant.git](https://github.com/YOUR_USERNAME/ai-learning-assistant.git)