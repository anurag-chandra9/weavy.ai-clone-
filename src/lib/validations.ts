import { z } from 'zod'

export const NodeTypeSchema = z.enum(['text', 'image', 'llm'])

export const PositionSchema = z.object({
  x: z.number(),
  y: z.number(),
})

export const TextNodeDataSchema = z.object({
  content: z.string(),
  label: z.string().optional(),
})

export const ImageNodeDataSchema = z.object({
  images: z.array(z.string()), // base64 or URLs
  label: z.string().optional(),
})

export const LLMNodeDataSchema = z.object({
  model: z.string().default('gemini-pro'),
  output: z.string().optional(),
  isLoading: z.boolean().default(false),
  label: z.string().optional(),
})

export const NodeDataSchema = z.union([
  TextNodeDataSchema,
  ImageNodeDataSchema,
  LLMNodeDataSchema,
])

export const CreateNodeSchema = z.object({
  workflowId: z.string(),
  type: NodeTypeSchema,
  position: PositionSchema,
  data: NodeDataSchema,
})

export const UpdateNodeSchema = z.object({
  id: z.string(),
  position: PositionSchema.optional(),
  data: NodeDataSchema.optional(),
})

export const CreateEdgeSchema = z.object({
  workflowId: z.string(),
  source: z.string(),
  target: z.string(),
  sourceHandle: z.string().optional(),
  targetHandle: z.string().optional(),
})

export const CreateWorkflowSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
})

export const RunLLMSchema = z.object({
  nodeId: z.string(),
  systemPrompt: z.string().optional(),
  userMessage: z.string(),
  images: z.array(z.string()).optional(),
})