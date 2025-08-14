# AI Interview Chatbot

A comprehensive AI-powered mock interview platform built with Next.js, React, and Google's Generative AI. This application helps users prepare for job interviews through intelligent, personalized AI coaching.

## 🚀 Features

- **AI-Powered Interviews**: Dynamic interview questions generated using Google's Generative AI
- **Real-time Feedback**: Get instant feedback on your interview responses
- **Video Recording**: Record your interview sessions for later review
- **Speech-to-Text**: Voice input capability for natural interaction
- **User Authentication**: Secure login with Clerk authentication
- **Dashboard Analytics**: Track your interview performance and progress
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Technologies Used

### Frontend
- **Next.js 14** - React framework for full-stack development
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Headless UI components
- **Lucide React** - Icon library

### Backend & Database
- **Neon Database** - Serverless PostgreSQL database
- **Drizzle ORM** - Type-safe database toolkit
- **Clerk** - Authentication and user management

### AI & Features
- **Google Generative AI** - AI interview functionality
- **React Hook Speech-to-Text** - Voice input capability
- **React Webcam** - Camera functionality for video interviews

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/HARSHGUPTA10100/ai-interview-chatbot.git
   cd ai-interview-chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   DATABASE_URL=your_neon_database_url
   CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   GOOGLE_AI_API_KEY=your_google_ai_api_key
   ```

4. **Set up the database**
   ```bash
   npm run db:push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

1. **Sign Up/Login**: Create an account or sign in using Clerk authentication
2. **Create Interview**: Select your role and start a new mock interview
3. **Answer Questions**: Respond to AI-generated interview questions
4. **Get Feedback**: Receive real-time feedback on your responses
5. **Track Progress**: Monitor your performance in the dashboard

## 📁 Project Structure

```
ai-interview-chatbot/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   └── (auth)/           # Authentication pages
├── components/            # Reusable UI components
├── utils/                # Utility functions and database
├── lib/                  # Library configurations
└── public/               # Static assets
```

## 🔧 API Endpoints

- `POST /api/fetchUserData` - Fetch user interview data

## 🚀 Deployment

This project can be deployed on Vercel, Netlify, or any other hosting platform that supports Next.js.

## 🤝 Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

**Developed by Harsh Gupta**

- GitHub: [@HARSHGUPTA10100](https://github.com/HARSHGUPTA10100)
- Contact: +91 9137455824

## 🙏 Acknowledgments

- Google Generative AI for providing the AI capabilities
- Clerk for authentication services
- Next.js team for the amazing framework
- All contributors and supporters

---

⭐ If you find this project helpful, please give it a star on GitHub! 