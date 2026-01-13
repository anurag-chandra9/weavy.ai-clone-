import { createTRPCRouter } from './trpc'
import { workflowRouter } from './routers/workflow'

export const appRouter = createTRPCRouter({
  workflow: workflowRouter,
})

export type AppRouter = typeof appRouter