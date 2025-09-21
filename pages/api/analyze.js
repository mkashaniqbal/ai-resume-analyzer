import formidable from 'formidable'
import fs from 'fs'
import pdfParse from 'pdf-parse'
import mammoth from 'mammoth'
import OpenAI from 'openai'

export const config = {
  api: {
    bodyParser: false,
  },
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

async function parseFile(filePath, mimeType) {
  try {
    if (mimeType === 'application/pdf') {
      const dataBuffer = fs.readFileSync(filePath)
      const data = await pdfParse(dataBuffer)
      return data.text
    } else if (
      mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      mimeType === 'application/msword'
    ) {
      const result = await mammoth.extractRawText({ path: filePath })
      return result.value
    } else {
      throw new Error('Unsupported file type')
    }
  } catch (error) {
    console.error('Error parsing file:', error)
    throw new Error('Failed to parse resume file')
  }
}

async function analyzeResume(resumeText) {
  const prompt = `
    Analyze this resume for ATS (Applicant Tracking System) compatibility and provide a comprehensive evaluation.

    Resume content:
    ${resumeText}

    Please provide your analysis in the following JSON format:
    {
      "score": [number from 0-100],
      "strengths": [array of 3-5 specific strengths],
      "weaknesses": [array of 3-5 specific weaknesses or areas lacking],
      "improvements": [array of 4-6 actionable improvement suggestions]
    }

    Focus on:
    - ATS keyword optimization
    - Format and structure
    - Content relevance and impact
    - Professional presentation
    - Skills and experience alignment
    - Quantifiable achievements
    - Contact information completeness
    - Section organization

    Provide specific, actionable feedback that will help improve the resume's performance in ATS systems and with human recruiters.
  `

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume analyzer and career coach. Provide detailed, constructive feedback in the exact JSON format requested.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1500,
    })

    const analysis = completion.choices[0].message.content

    try {
      const cleanedAnalysis = analysis.replace(/```json\n?|\n?```/g, '').trim()
      return JSON.parse(cleanedAnalysis)
    } catch (parseError) {
      console.error('Error parsing OpenAI response:', parseError)

      return {
        score: 75,
        strengths: [
          'Resume successfully uploaded and processed',
          'Content appears professional',
          'File format is compatible with ATS systems'
        ],
        weaknesses: [
          'Unable to provide detailed analysis at this time',
          'Consider reviewing format and keywords',
          'Ensure all sections are clearly defined'
        ],
        improvements: [
          'Try uploading again for a detailed analysis',
          'Ensure your resume includes relevant keywords for your target role',
          'Use clear section headings and bullet points',
          'Include quantifiable achievements where possible'
        ]
      }
    }
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw new Error('Failed to analyze resume content')
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: 'OpenAI API key not configured' })
  }

  try {
    const form = formidable({
      maxFileSize: 10 * 1024 * 1024, // 10MB
      keepExtensions: true,
    })

    const [fields, files] = await form.parse(req)

    const resumeFile = Array.isArray(files.resume) ? files.resume[0] : files.resume

    if (!resumeFile) {
      return res.status(400).json({ error: 'No resume file uploaded' })
    }

    // Parse the file content
    const resumeText = await parseFile(resumeFile.filepath, resumeFile.mimetype)

    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ error: 'Resume content is too short or could not be extracted' })
    }

    // Analyze the resume
    const analysis = await analyzeResume(resumeText)

    // Clean up uploaded file
    try {
      fs.unlinkSync(resumeFile.filepath)
    } catch (cleanupError) {
      console.error('Error cleaning up file:', cleanupError)
    }

    res.status(200).json(analysis)
  } catch (error) {
    console.error('API error:', error)
    res.status(500).json({
      error: 'Failed to analyze resume',
      details: error.message
    })
  }
}