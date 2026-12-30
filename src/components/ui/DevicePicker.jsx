// Featured projects as 3D objects

'use client'

import { useState } from 'react'
import Stage from './Stage'

const ITEMS = [['affordaflow', 'AffordaFlow'], ['cinebook', 'CineBook'], ['routiva', 'Routiva'], ['agapaygo', 'AgapayGo']]

export default function DevicePicker() {
  const [name, setName] = useState('affordaflow')
  return (
    <div className="mt-8">
      <Stage key={name} name={name} className="h-80 md:h-96" />
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {ITEMS.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={id === name} onClick={() => setName(id)} className="chip">{label}</button>
        ))}
      </div>
    </div>
  )
}
