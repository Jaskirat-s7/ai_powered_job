const OpenAI = require('openai');

// Initialize OpenAI
// Note: In a real production app, you would handle the missing key more gracefully
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock-key' // Fallback for dev without key
});

exports.generateEmbedding = async (text) => {
    if (!process.env.OPENAI_API_KEY) {
        // Return mock embedding if no key
        return Array(1536).fill(0).map(() => Math.random());
    }

    try {
        const response = await openai.embeddings.create({
            model: 'text-embedding-ada-002',
            input: text,
        });
        return response.data[0].embedding;
    } catch (error) {
        console.error('OpenAI Embedding Error:', error);
        throw new Error('Failed to generate embedding');
    }
};

exports.analyzeJobMatch = async (userProfile, jobDescription) => {
    if (!process.env.OPENAI_API_KEY) {
        // Mock response
        return {
            score: 85,
            explanation: "This is a mock match explanation because no OpenAI API key was provided. The job seems to align well with your skills in React and Node.js."
        };
    }

    try {
        const prompt = `
      Analyze the fit between the following user profile and job description.
      
      User Profile:
      Skills: ${userProfile.skills.join(', ')}
      Experience: ${userProfile.experience || 'Not specified'}
      
      Job Description:
      ${jobDescription}
      
      Provide a JSON response with:
      1. score: A match score from 0 to 100.
      2. explanation: A concise 2-3 sentence explanation of why this is a good or bad fit.
    `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "gpt-3.5-turbo",
            response_format: { type: "json_object" },
        });

        return JSON.parse(completion.choices[0].message.content);
    } catch (error) {
        console.error('OpenAI Match Error:', error);
        throw new Error('Failed to analyze job match');
    }
};
