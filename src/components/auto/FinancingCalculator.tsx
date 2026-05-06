'use client'

import { useMemo, useState } from 'react'

import { formatZMW } from '@/lib/utils'

interface FinancingCalculatorProps {
  vehiclePrice: number
}

export default function FinancingCalculator({ vehiclePrice }: FinancingCalculatorProps) {
  const [depositPercent, setDepositPercent] = useState(20)
  const [termMonths, setTermMonths] = useState(36)
  const [annualRate, setAnnualRate] = useState(24)

  const monthly = useMemo(() => {
    const principal = vehiclePrice * ((100 - depositPercent) / 100)
    const monthlyRate = annualRate / 100 / 12
    if (!monthlyRate) return principal / termMonths
    const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, termMonths)
    const denominator = Math.pow(1 + monthlyRate, termMonths) - 1
    return numerator / denominator
  }, [annualRate, depositPercent, termMonths, vehiclePrice])

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="font-heading text-lg font-bold text-zambia-black">Financing Estimator</h3>
      <p className="mt-1 text-sm text-gray-600">Partner banks: Stanbic, Atlas Mara, ZNBS</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="space-y-2 text-sm text-gray-700">
          <span>Deposit ({depositPercent}%)</span>
          <input
            type="range"
            min={10}
            max={60}
            value={depositPercent}
            onChange={(event) => setDepositPercent(Number(event.target.value))}
            className="w-full"
          />
        </label>
        <label className="space-y-2 text-sm text-gray-700">
          <span>Term ({termMonths} months)</span>
          <input
            type="range"
            min={12}
            max={72}
            step={6}
            value={termMonths}
            onChange={(event) => setTermMonths(Number(event.target.value))}
            className="w-full"
          />
        </label>
        <label className="space-y-2 text-sm text-gray-700">
          <span>Rate ({annualRate}%)</span>
          <input
            type="range"
            min={10}
            max={36}
            value={annualRate}
            onChange={(event) => setAnnualRate(Number(event.target.value))}
            className="w-full"
          />
        </label>
      </div>

      <p className="mt-4 text-base font-semibold text-zambia-black">
        Estimated monthly payment: <span className="text-auto-primary">{formatZMW(monthly)}</span>
      </p>
    </div>
  )
}
