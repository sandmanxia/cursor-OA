import type { ApiResponse } from '@/types/auth'
import { delay } from '@/utils/helpers'

export async function mockRequest<T>(data: T, message = 'success'): Promise<ApiResponse<T>> {
  await delay()
  return { code: 200, message, data }
}

export async function mockError(message: string): Promise<never> {
  await delay()
  throw new Error(message)
}
