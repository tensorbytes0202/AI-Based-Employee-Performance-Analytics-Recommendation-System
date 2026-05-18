const axios = require('axios');

// @desc    Generate AI Recommendation
// @route   POST /api/ai/recommend
// @access  Private
const generateRecommendation = async (req, res, next) => {
    try {
        const { name, performanceScore, skills, department, experience } = req.body;

        if (!name || performanceScore === undefined || !skills || !department || experience === undefined) {
            res.status(400);
            throw new Error('Please provide all employee details for recommendation');
        }

        const prompt = `
            Analyze the following employee's performance data and provide insights:
            Name: ${name}
            Department: ${department}
            Performance Score: ${performanceScore}/100
            Skills: ${skills.join(', ')}
            Experience: ${experience} years

            Please provide the following in a structured JSON format ONLY:
            {
                "promotionRecommendation": "Yes/No with brief reason",
                "skillImprovement": "Suggestions for skills to improve",
                "trainingSuggestion": "Specific training courses or areas",
                "performanceFeedback": "Brief feedback on overall performance"
            }
        `;

        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'google/gemini-2.5-pro', // or any available model
                messages: [{ role: 'user', content: prompt }],
                response_format: { type: "json_object" }
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    'HTTP-Referer': 'http://localhost:5000', // Update in production
                    'X-Title': 'AI Employee Analytics',
                    'Content-Type': 'application/json'
                }
            }
        );

        let aiData = response.data.choices[0].message.content;
        
        // Handle potential markdown JSON wrapping
        if (aiData.startsWith('```json')) {
            aiData = aiData.replace(/^```json\n/, '').replace(/\n```$/, '');
        }

        const parsedData = JSON.parse(aiData);

        res.status(200).json(parsedData);
    } catch (error) {
        console.error('AI API Error:', error.response ? error.response.data : error.message);
        res.status(500);
        throw new Error('Failed to generate AI recommendation');
    }
};

module.exports = {
    generateRecommendation
};
