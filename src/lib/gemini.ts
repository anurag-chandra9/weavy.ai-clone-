import { GoogleGenerativeAI } from '@google/generative-ai'

export async function runGemini({
  systemPrompt,
  userMessage,
  images = [],
}: {
  systemPrompt?: string
  userMessage: string
  images?: string[]
}) {
  const apiKey = process.env.GOOGLE_API_KEY
  
  if (!apiKey || apiKey === 'demo_key') {
    console.log('Running in demo mode - no API key')
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    let mockResponse = `Mock AI Response for: "${userMessage.substring(0, 50)}..."`
    
    if (systemPrompt?.includes('Amazon')) {
      mockResponse = `**Premium Wireless Headphones - AudioTech Pro**

• Active Noise Cancellation technology blocks out distractions
• 30-hour battery life with quick charge (5 min = 2 hours)
• Premium leather padding for all-day comfort
• Professional-grade audio quality for audiophiles
• Perfect for work, travel, and entertainment

Experience superior sound quality with our flagship wireless headphones.`
    } else if (systemPrompt?.includes('Instagram')) {
      mockResponse = `🎧 Elevate your audio experience with AudioTech Pro! ✨

Premium wireless headphones with:
🔇 Active Noise Cancellation
🔋 30-hour battery life
⚡ Quick charge technology
🎵 Professional-grade sound

#AudioTechPro #WirelessHeadphones #PremiumAudio`
    } else if (systemPrompt?.includes('SEO')) {
      mockResponse = `**Meta Title:** AudioTech Pro Wireless Headphones - Premium ANC & 30Hr Battery

**Meta Description:** Premium wireless headphones with active noise cancellation, 30-hour battery life, and professional audio quality.

**Focus Keywords:** wireless headphones, noise cancelling headphones, premium audio`
    } else if (images.length > 0) {
      mockResponse = `Based on the ${images.length} uploaded image(s), I can analyze the visual content. The images appear to show interesting subject matter that could be used for various creative purposes.`
    }
    
    return mockResponse
  }

  console.log('Calling Gemini API with key:', apiKey.substring(0, 10) + '...')
  
  try {
    const genAI = new GoogleGenerativeAI(apiKey)

    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.0-flash'
    })

    let prompt = userMessage
    if (systemPrompt) {
      prompt = `${systemPrompt}\n\n${userMessage}`
    }

    console.log('Prompt:', prompt.substring(0, 100) + '...')
    console.log('Images count:', images.length)

    if (images.length > 0) {
      const imageParts = images.map(image => {
        const base64Data = image.includes(',') ? image.split(',')[1] : image
        const mimeType = image.includes('png') ? 'image/png' : 'image/jpeg'
        return {
          inlineData: {
            data: base64Data,
            mimeType
          }
        }
      })

      const result = await model.generateContent([prompt, ...imageParts])
      const response = await result.response
      return response.text()
    } else {
      const result = await model.generateContent(prompt)
      const response = await result.response
      return response.text()
    }
  } catch (error: any) {
    console.error('Gemini API error:', error?.message || error)
    console.error('Full error:', JSON.stringify(error, null, 2))
    
    if (error?.message?.includes('API_KEY')) {
      throw new Error('Invalid Google API key. Please check your GOOGLE_API_KEY in .env')
    }
    if (error?.message?.includes('quota')) {
      throw new Error('API quota exceeded. Please try again later or use a different API key.')
    }
    if (error?.message?.includes('safety')) {
      throw new Error('Content was blocked by safety filters. Please try different input.')
    }
    
    throw new Error(`Gemini API error: ${error?.message || 'Unknown error'}`)
  }
}
