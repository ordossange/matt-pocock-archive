import { useState } from 'react'

const CONCURRENT_PROMISES = {}

const __cache = new Map()

const cacheGet = (key: string) => {
  return __cache.get(key)
}

const cacheSet = (key: string, value) => {
  return __cache.set(key, value)
}

export const useSuspendPromise = <T>(key: string, fn: () => Promise<T>): {
  revalidate: () => Promise<void>
  data: T
  isRevalidating: boolean
} => {
  const [isRevalidating, setIsRevalidating] = useState(false)
  const revalidate = async () => {
    setIsRevalidating(true)
    const promise = fn()
    CONCURRENT_PROMISES[key] = promise

    const data = await promise
    cacheSet(key, data)
    delete CONCURRENT_PROMISES[key]
    setIsRevalidating(false)
  }

  if (cacheGet(key)) {
    return {
      data: cacheGet(key),
      revalidate,
      isRevalidating,
    }
  }

  if (!CONCURRENT_PROMISES[key]) {
    revalidate()
  }

  if (typeof CONCURRENT_PROMISES[key].then === 'function') {
    throw CONCURRENT_PROMISES[key]
  }

  return {
    data: CONCURRENT_PROMISES[key],
    revalidate,
    isRevalidating,
  }
}
