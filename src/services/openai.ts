import axios from 'axios';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

let apiKey: string | null = null;

export const initializeOpenAI = (key: string) => {
  apiKey = key;
};

export const generateSuggestion = async (
  fieldType: 'financial' | 'employment' | 'reason',
  context?: string
): Promise<{ suggestion: string; error?: string }> => {
  if (!apiKey) {
    return { suggestion: '', error: 'API key not set' };
  }

  try {
    const systemPrompts = {
      financial: 'You are helping someone describe their current financial situation for a government assistance application. Be empathetic, clear, and help them articulate their financial hardship in a way that accurately represents their needs.',
      employment: 'You are helping someone describe their employment circumstances for a government assistance application. Help them clearly explain their work situation, including any challenges or changes in employment.',
      reason: 'You are helping someone explain why they are applying for government assistance. Help them articulate their need for support in a clear, respectful manner that explains their situation.'
    };

    const userPrompts = {
      financial: context || 'I am experiencing financial hardship and need help describing my situation.',
      employment: context || 'I need help describing my current employment circumstances.',
      reason: context || 'I need help explaining why I am applying for assistance.'
    };

    const response = await axios.post(OPENAI_API_URL, {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: systemPrompts[fieldType]
        },
        {
          role: 'user',
          content: userPrompts[fieldType]
        }
      ],
      max_tokens: 200,
      temperature: 0.7
    }, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 10000,
    });

    const suggestion = response.data.choices[0]?.message?.content?.trim();

    if (!suggestion) {
      throw new Error('No suggestion received from AI service');
    }

    return { suggestion };
  } catch (error) {
    console.error('OpenAI API Error:', error);
    let errorMessage = 'Something went wrong. Please try again.';
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        errorMessage = 'Invalid API key. Please check your configuration.';
      } else if (error.response?.status === 429) {
        errorMessage = 'Too many requests. Please wait and try again.';
      }
    }

    return {
      suggestion: '',
      error: errorMessage
    };
  }
};