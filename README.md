# AI Resume Analyzer

A Next.js application that analyzes resumes using AI to provide ATS compatibility scores, strengths, weaknesses, and improvement suggestions.

## Features

- 📄 **File Upload**: Support for PDF and DOCX resume files
- 🤖 **AI Analysis**: Powered by OpenAI GPT-4o-mini for intelligent resume evaluation
- 📊 **ATS Score**: Get a compatibility score (0-100) for Applicant Tracking Systems
- ✅ **Strengths**: Identify what's working well in your resume
- ❌ **Weaknesses**: Discover areas that need improvement
- 💡 **Suggestions**: Receive actionable recommendations to enhance your resume

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd ai-resume-analyzer
npm install
```

### 2. Environment Setup

1. Copy the environment file:
```bash
cp .env.example .env.local
```

2. Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)

3. Update `.env.local`:
```env
OPENAI_API_KEY=your_actual_openai_api_key_here
```

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Deployment on Vercel

### Option 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project" and import your GitHub repository
4. Add your environment variable:
   - Key: `OPENAI_API_KEY`
   - Value: Your actual OpenAI API key
5. Click "Deploy"

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
# Follow the prompts
# Add environment variables when prompted
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | Your OpenAI API key for resume analysis |

## Supported File Types

- **PDF** (.pdf)
- **Microsoft Word** (.docx, .doc)
- **Maximum file size**: 10MB

## Tech Stack

- **Frontend**: Next.js, React, TailwindCSS
- **Backend**: Next.js API Routes
- **AI**: OpenAI GPT-4o-mini
- **File Processing**: pdf-parse, mammoth
- **Deployment**: Vercel

## Project Structure

```
ai-resume-analyzer/
├── pages/
│   ├── api/
│   │   └── analyze.js          # Resume analysis API endpoint
│   ├── _app.js                 # App component with global styles
│   └── index.js                # Main application page
├── styles/
│   └── globals.css             # Global styles with TailwindCSS
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # TailwindCSS configuration
├── next.config.js              # Next.js configuration
├── vercel.json                 # Vercel deployment configuration
└── .env.local                  # Environment variables (local)
```

## API Usage

### POST /api/analyze

Analyzes an uploaded resume file.

**Request**: Multipart form data with a file field named "resume"

**Response**:
```json
{
  "score": 85,
  "strengths": [
    "Clear professional summary",
    "Quantified achievements",
    "Relevant technical skills"
  ],
  "weaknesses": [
    "Missing contact information",
    "Limited industry keywords"
  ],
  "improvements": [
    "Add LinkedIn profile URL",
    "Include more industry-specific keywords",
    "Expand on leadership experience"
  ]
}
```

## Cost Considerations

- OpenAI API costs approximately $0.0015 per analysis (using gpt-4o-mini)
- Vercel free tier includes 100GB bandwidth and 100GB-hours of compute
- No additional costs for file storage (temporary processing only)

## Troubleshooting

### Common Issues

1. **"OpenAI API key not configured"**
   - Ensure `OPENAI_API_KEY` is set in your environment variables
   - Check that the key is valid and has credits

2. **File upload fails**
   - Check file size (max 10MB)
   - Ensure file is PDF or DOCX format
   - Verify the file is not corrupted

3. **Analysis takes too long**
   - Large files may take 10-30 seconds to process
   - Check your OpenAI API rate limits

### Local Development

```bash
# Check if dependencies are installed
npm list

# Run in development mode with verbose logging
npm run dev

# Build for production
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.