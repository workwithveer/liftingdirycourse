import { Suspense } from 'react'
import { auth } from '@clerk/nextjs/server'
import { eq, and, gte, lt } from 'drizzle-orm'
import db from '@/db'
import { workouts, workoutExercises, exercises, sets } from '@/db/schema'
import DatePicker from './DatePicker'

interface PageProps {
  searchParams: Promise<{ date?: string }>
}

async function WorkoutList({ userId, date }: { userId: string; date: string }) {
  const dayStart = new Date(`${date}T00:00:00.000Z`)
  const dayEnd = new Date(`${date}T23:59:59.999Z`)

  const rows = await db
    .select()
    .from(workouts)
    .leftJoin(workoutExercises, eq(workoutExercises.workoutId, workouts.id))
    .leftJoin(exercises, eq(exercises.id, workoutExercises.exerciseId))
    .leftJoin(sets, eq(sets.workoutExerciseId, workoutExercises.id))
    .where(
      and(
        eq(workouts.userId, userId),
        gte(workouts.startedAt, dayStart),
        lt(workouts.startedAt, dayEnd)
      )
    )
    .orderBy(workouts.startedAt, workoutExercises.order, sets.setNumber)

  if (rows.length === 0) {
    return (
      <p className="text-zinc-500 dark:text-zinc-400">No workouts logged for this date.</p>
    )
  }

  type SetRow = typeof rows[number]['sets']
  type ExerciseGroup = { exercise: typeof rows[number]['exercises']; sets: SetRow[] }
  type WorkoutGroup = {
    workout: typeof rows[number]['workouts']
    exercises: Map<string, ExerciseGroup>
  }

  const workoutMap = new Map<string, WorkoutGroup>()

  for (const row of rows) {
    const w = row.workouts
    if (!workoutMap.has(w.id)) {
      workoutMap.set(w.id, { workout: w, exercises: new Map() })
    }
    const wg = workoutMap.get(w.id)!
    const we = row.workout_exercises
    if (we && !wg.exercises.has(we.id)) {
      wg.exercises.set(we.id, { exercise: row.exercises, sets: [] })
    }
    if (we && row.sets) {
      wg.exercises.get(we.id)!.sets.push(row.sets)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {[...workoutMap.values()].map(({ workout, exercises: exMap }) => (
        <div key={workout.id} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {workout.name ?? 'Unnamed workout'}
          </h2>

          <div className="flex flex-col gap-4">
            {[...exMap.values()].map(({ exercise, sets: exSets }, i) => (
              <div key={i}>
                <h3 className="mb-2 text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {exercise?.name ?? 'Unknown exercise'}
                </h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-zinc-400">
                      <th className="pb-1 pr-4 font-normal">Set</th>
                      <th className="pb-1 pr-4 font-normal">Reps</th>
                      <th className="pb-1 pr-4 font-normal">Weight (kg)</th>
                      <th className="pb-1 font-normal">RPE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exSets.map((s) => s && (
                      <tr key={s.id} className="border-t border-zinc-100 dark:border-zinc-800">
                        <td className="py-1 pr-4 text-zinc-700 dark:text-zinc-300">{s.setNumber}</td>
                        <td className="py-1 pr-4 text-zinc-700 dark:text-zinc-300">{s.reps ?? '—'}</td>
                        <td className="py-1 pr-4 text-zinc-700 dark:text-zinc-300">{s.weightKg ?? '—'}</td>
                        <td className="py-1 text-zinc-700 dark:text-zinc-300">{s.rpe ?? '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const { userId } = await auth()
  const resolvedParams = await searchParams
  const date = resolvedParams.date ?? new Date().toISOString().slice(0, 10)

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Dashboard</h1>
        <Suspense>
          <DatePicker />
        </Suspense>
      </div>

      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        Workouts for <span className="font-medium text-zinc-700 dark:text-zinc-300">{date}</span>
      </p>

      {userId ? (
        <WorkoutList userId={userId} date={date} />
      ) : (
        <p className="text-zinc-500">Sign in to view your workouts.</p>
      )}
    </main>
  )
}
