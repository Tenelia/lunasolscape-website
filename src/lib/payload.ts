import { getPayload } from 'payload'
import config from '@/payload.config'

interface PayloadCache {
  promise: Promise<ReturnType<typeof getPayload>> | null
}

declare global {
  // eslint-disable-next-line no-var
  var payload: PayloadCache | undefined
}

const cached: PayloadCache = global.payload || { promise: null }

if (!global.payload) {
  global.payload = cached
}

export const getPayloadClient = async () => {
  if (!cached.promise) {
    cached.promise = getPayload({ config })
  }
  if (!cached.promise) {
    throw new Error('Failed to initialize Payload client')
  }
  return cached.promise
}
