import { WorkflowNode } from '@/store/workflow'
import { Edge } from 'reactflow'

export const sampleWorkflow = {
  name: 'Product Listing Generator',
  description: 'Generate product listings for multiple platforms using AI',
  nodes: [
    // System Prompt Node
    {
      id: 'system-prompt-1',
      type: 'text',
      position: { x: 100, y: 100 },
      data: {
        content: 'You are an expert product marketing copywriter. Analyze the provided product images and specifications to create compelling, accurate product listings for different platforms. Focus on key features, benefits, and target audience appeal.',
        label: 'System Prompt'
      }
    },
    // Product Specs Node
    {
      id: 'product-specs-1',
      type: 'text',
      position: { x: 100, y: 250 },
      data: {
        content: 'Product: Wireless Bluetooth Headphones\nBrand: AudioTech Pro\nFeatures: Active Noise Cancellation, 30-hour battery, Quick charge, Premium leather padding\nPrice: $199\nTarget Audience: Professionals and audiophiles',
        label: 'Product Specifications'
      }
    },
    // Image Nodes
    {
      id: 'product-image-1',
      type: 'image',
      position: { x: 100, y: 400 },
      data: {
        images: [],
        label: 'Product Photo 1'
      }
    },
    {
      id: 'product-image-2',
      type: 'image',
      position: { x: 100, y: 550 },
      data: {
        images: [],
        label: 'Product Photo 2'
      }
    },
    {
      id: 'product-image-3',
      type: 'image',
      position: { x: 100, y: 700 },
      data: {
        images: [],
        label: 'Product Photo 3'
      }
    },
    // Main LLM Node
    {
      id: 'main-llm-1',
      type: 'llm',
      position: { x: 500, y: 350 },
      data: {
        model: 'gemini-pro-vision',
        label: 'Product Analyzer'
      }
    },
    // Output LLM Nodes
    {
      id: 'amazon-llm-1',
      type: 'llm',
      position: { x: 900, y: 200 },
      data: {
        model: 'gemini-pro',
        label: 'Amazon Listing Generator'
      }
    },
    {
      id: 'instagram-llm-1',
      type: 'llm',
      position: { x: 900, y: 400 },
      data: {
        model: 'gemini-pro',
        label: 'Instagram Caption Generator'
      }
    },
    {
      id: 'seo-llm-1',
      type: 'llm',
      position: { x: 900, y: 600 },
      data: {
        model: 'gemini-pro',
        label: 'SEO Meta Generator'
      }
    },
    // Prompt nodes for specific outputs
    {
      id: 'amazon-prompt-1',
      type: 'text',
      position: { x: 650, y: 100 },
      data: {
        content: 'Create an Amazon product listing with: compelling title (under 200 chars), bullet points highlighting key features, detailed description, and relevant keywords for search optimization.',
        label: 'Amazon Prompt'
      }
    },
    {
      id: 'instagram-prompt-1',
      type: 'text',
      position: { x: 650, y: 300 },
      data: {
        content: 'Create an engaging Instagram caption with emojis, relevant hashtags, and a call-to-action. Keep it conversational and visually appealing for social media.',
        label: 'Instagram Prompt'
      }
    },
    {
      id: 'seo-prompt-1',
      type: 'text',
      position: { x: 650, y: 500 },
      data: {
        content: 'Generate SEO-optimized meta title (under 60 chars), meta description (under 160 chars), and focus keywords for search engine optimization.',
        label: 'SEO Prompt'
      }
    }
  ] as WorkflowNode[],
  edges: [
    // Main LLM connections
    { id: 'e1', source: 'system-prompt-1', target: 'main-llm-1', targetHandle: 'system_prompt' },
    { id: 'e2', source: 'product-specs-1', target: 'main-llm-1', targetHandle: 'user_message' },
    { id: 'e3', source: 'product-image-1', target: 'main-llm-1', targetHandle: 'images' },
    { id: 'e4', source: 'product-image-2', target: 'main-llm-1', targetHandle: 'images' },
    { id: 'e5', source: 'product-image-3', target: 'main-llm-1', targetHandle: 'images' },
    
    // Output LLM connections
    { id: 'e6', source: 'amazon-prompt-1', target: 'amazon-llm-1', targetHandle: 'system_prompt' },
    { id: 'e7', source: 'main-llm-1', target: 'amazon-llm-1', targetHandle: 'user_message' },
    
    { id: 'e8', source: 'instagram-prompt-1', target: 'instagram-llm-1', targetHandle: 'system_prompt' },
    { id: 'e9', source: 'main-llm-1', target: 'instagram-llm-1', targetHandle: 'user_message' },
    
    { id: 'e10', source: 'seo-prompt-1', target: 'seo-llm-1', targetHandle: 'system_prompt' },
    { id: 'e11', source: 'main-llm-1', target: 'seo-llm-1', targetHandle: 'user_message' }
  ] as Edge[]
}