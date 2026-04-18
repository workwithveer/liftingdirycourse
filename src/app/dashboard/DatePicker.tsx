'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export default function DatePicker() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const date = searchParams.get('date') ?? new Date().toISOString().slice(0, 10)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('date', e.target.value)
    router.push(`/dashboard?${params.toString()}`)
  }

  return (
    <input
      type="date"
      value={date}
      onChange={handleChange}
      className="rounded-md border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
    />
  )
}
