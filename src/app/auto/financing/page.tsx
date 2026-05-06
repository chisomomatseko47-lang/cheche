'use client'

import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'

import SectionTitle from '@/components/shared/SectionTitle'
import { formatZMW } from '@/lib/utils'

interface FinancingFormValues {
  fullName: string
  phone: string
  email: string
  grossIncome: number
  preferredVehicleBudget: number
}

export default function AutoFinancingPage() {
  const [loanAmount, setLoanAmount] = useState(180000)
  const [months, setMonths] = useState(48)
  const [rate, setRate] = useState(22)

  const monthlyInstallment = useMemo(() => {
    const monthlyRate = rate / 100 / 12
    const num = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)
    const den = Math.pow(1 + monthlyRate, months) - 1
    return num / den
  }, [loanAmount, months, rate])

  const { register, handleSubmit } = useForm<FinancingFormValues>()

  const onSubmit = (values: FinancingFormValues) => {
    alert(`Pre-qualification captured for ${values.fullName}. Estimated installment: ${formatZMW(monthlyInstallment)}`)
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-auto-primary p-8 text-white shadow-soft">
        <SectionTitle title="Vehicle Financing" subtitle="Flexible financing with partner banks and structured affordability checks." />
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Loan calculator</h2>
          <label className="block text-sm text-gray-700">
            Loan amount
            <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} className="mt-1 w-full rounded-lg border-gray-300" />
          </label>
          <label className="block text-sm text-gray-700">
            Term in months
            <input type="number" value={months} onChange={(e) => setMonths(Number(e.target.value))} className="mt-1 w-full rounded-lg border-gray-300" />
          </label>
          <label className="block text-sm text-gray-700">
            Annual interest rate %
            <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="mt-1 w-full rounded-lg border-gray-300" />
          </label>
          <p className="text-lg font-bold text-auto-primary">Estimated monthly payment: {formatZMW(Number.isFinite(monthlyInstallment) ? monthlyInstallment : 0)}</p>
          <div className="rounded-lg bg-gray-50 p-3 text-sm text-gray-700">Partner banks: Stanbic, Atlas Mara, ZNBS</div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Pre-qualification form</h2>
          <input {...register('fullName', { required: true })} placeholder="Full name" className="w-full rounded-lg border-gray-300" />
          <input {...register('phone', { required: true })} placeholder="Phone" className="w-full rounded-lg border-gray-300" />
          <input {...register('email', { required: true })} placeholder="Email" className="w-full rounded-lg border-gray-300" />
          <input type="number" {...register('grossIncome', { valueAsNumber: true, required: true })} placeholder="Gross monthly income" className="w-full rounded-lg border-gray-300" />
          <input type="number" {...register('preferredVehicleBudget', { valueAsNumber: true, required: true })} placeholder="Preferred vehicle budget" className="w-full rounded-lg border-gray-300" />
          <button className="w-full rounded-lg bg-auto-primary px-4 py-2.5 font-semibold text-white hover:bg-blue-700">Submit</button>
          <ul className="rounded-lg bg-gray-50 p-3 text-sm text-gray-700">
            <li>Requirements checklist:</li>
            <li>- NRC / Passport copy</li>
            <li>- 3 months bank statement</li>
            <li>- Proof of income</li>
            <li>- Utility bill or proof of address</li>
          </ul>
        </form>
      </section>
    </main>
  )
}
