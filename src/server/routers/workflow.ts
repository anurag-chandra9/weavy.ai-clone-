import { z } from 'zod'
import { createTRPCRouter, protectedProcedure } from '../trpc'
import { 
  CreateWorkflowSchema, 
  CreateNodeSchema, 
  UpdateNodeSchema, 
  CreateEdgeSchema,
  RunLLMSchema 
} from '@/lib/validations'
import { runGemini } from '@/lib/gemini'
import { db } from '@/lib/db'

export const workflowRouter = createTRPCRouter({
  // Workflows
  getWorkflows: protectedProcedure.query(async ({ ctx }) => {
    return db.workflow.findMany({
      where: { userId: ctx.userId },
      include: {
        nodes: true,
        edges: true,
      },
      orderBy: { updatedAt: 'desc' },
    })
  }),

  getWorkflow: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const workflow = await db.workflow.findFirst({
        where: { id: input.id, userId: ctx.userId },
        include: {
          nodes: true,
          edges: true,
        },
      })

      if (!workflow) {
        throw new Error('Workflow not found')
      }

      return workflow
    }),

  createWorkflow: protectedProcedure
    .input(CreateWorkflowSchema)
    .mutation(async ({ ctx, input }) => {
      return db.workflow.create({
        data: {
          ...input,
          userId: ctx.userId,
        },
      })
    }),

  // Nodes
  createNode: protectedProcedure
    .input(CreateNodeSchema)
    .mutation(async ({ ctx, input }) => {
      // Verify workflow ownership
      const workflow = await db.workflow.findFirst({
        where: { id: input.workflowId, userId: ctx.userId },
      })

      if (!workflow) {
        throw new Error('Workflow not found')
      }

      return db.node.create({
        data: input,
      })
    }),

  updateNode: protectedProcedure
    .input(UpdateNodeSchema)
    .mutation(async ({ ctx, input }) => {
      const { id, ...updateData } = input

      // Verify node ownership through workflow
      const node = await db.node.findFirst({
        where: { 
          id,
          workflow: { userId: ctx.userId }
        },
      })

      if (!node) {
        throw new Error('Node not found')
      }

      return db.node.update({
        where: { id },
        data: updateData,
      })
    }),

  deleteNode: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Verify node ownership through workflow
      const node = await db.node.findFirst({
        where: { 
          id: input.id,
          workflow: { userId: ctx.userId }
        },
      })

      if (!node) {
        throw new Error('Node not found')
      }

      // Delete associated edges first
      await db.edge.deleteMany({
        where: {
          OR: [
            { source: input.id },
            { target: input.id }
          ]
        }
      })

      return db.node.delete({
        where: { id: input.id },
      })
    }),

  // Edges
  createEdge: protectedProcedure
    .input(CreateEdgeSchema)
    .mutation(async ({ ctx, input }) => {
      // Verify workflow ownership
      const workflow = await db.workflow.findFirst({
        where: { id: input.workflowId, userId: ctx.userId },
      })

      if (!workflow) {
        throw new Error('Workflow not found')
      }

      return db.edge.create({
        data: input,
      })
    }),

  deleteEdge: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Verify edge ownership through workflow
      const edge = await db.edge.findFirst({
        where: { 
          id: input.id,
          workflow: { userId: ctx.userId }
        },
      })

      if (!edge) {
        throw new Error('Edge not found')
      }

      return db.edge.delete({
        where: { id: input.id },
      })
    }),

  // LLM Execution
  runLLM: protectedProcedure
    .input(RunLLMSchema)
    .mutation(async ({ ctx, input }) => {
      // For demo mode, skip database verification and just run the LLM
      const isDemoMode = ctx.userId === 'demo-user-123' || input.nodeId.startsWith('llm-')
      
      if (!isDemoMode) {
        // Verify node ownership for authenticated users
        const node = await db.node.findFirst({
          where: { 
            id: input.nodeId,
            workflow: { userId: ctx.userId }
          },
        })

        if (!node) {
          throw new Error('Node not found')
        }
      }

      try {
        const result = await runGemini({
          systemPrompt: input.systemPrompt,
          userMessage: input.userMessage,
          images: input.images,
        })

        // Only update database for non-demo mode
        if (!isDemoMode) {
          const node = await db.node.findFirst({
            where: { id: input.nodeId }
          })
          
          if (node) {
            await db.node.update({
              where: { id: input.nodeId },
              data: {
                data: {
                  ...(node.data as object),
                  output: result,
                  isLoading: false,
                }
              }
            })
          }
        }

        return { success: true, result }
      } catch (error) {
        // Only update database for non-demo mode
        if (!isDemoMode) {
          const node = await db.node.findFirst({
            where: { id: input.nodeId }
          })
          
          if (node) {
            await db.node.update({
              where: { id: input.nodeId },
              data: {
                data: {
                  ...(node.data as object),
                  isLoading: false,
                }
              }
            })
          }
        }

        throw new Error(error instanceof Error ? error.message : 'LLM execution failed')
      }
    }),
})