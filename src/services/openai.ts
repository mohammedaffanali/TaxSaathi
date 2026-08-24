export async function askOpenAI(prompt: string, history: { role: 'user' | 'assistant'; content: string }[], language: string) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      history,
      language,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error || 'OpenAI API request failed');
  }

  const result = await response.json();
  return result.reply;
}

export async function decodeErrorWithOpenAI(errorMessage: string, language: string) {
  const response = await fetch('/api/decode-error', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      errorMessage,
      language,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error || 'OpenAI API request failed');
  }

  return response.json();
}
