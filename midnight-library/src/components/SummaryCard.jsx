import { Card, CardContent } from '@/components/ui/card'

export default function SummaryCard({ icon: Icon, label, value, hint, hintClassName = 'text-slate-500' }) {
  return (
    <Card>
      <CardContent>
        {Icon && <Icon className="mb-3 text-violet-300" size={26} />}
        <p className="text-sm text-slate-400">{label}</p>
        <p className="mt-1 break-all text-2xl font-bold">{value}</p>
        {hint && <p className={`mt-2 text-xs ${hintClassName}`}>{hint}</p>}
      </CardContent>
    </Card>
  )
}
