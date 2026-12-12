import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

interface ServiceModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  serviceName: string
}

export default function ServiceModal({ open, onOpenChange, serviceName }: ServiceModalProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Service inquiry:', { service: serviceName, ...form })
    setForm({ name: '', email: '', phone: '', message: '' })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-line bg-paper text-ink sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="display text-2xl text-graphite">Poptat službu</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="service" className="text-ink-muted">
              Služba
            </Label>
            <input
              id="service"
              value={serviceName}
              readOnly
              className="field text-ink-light"
            />
          </div>
          <div>
            <Label htmlFor="name" className="text-ink-muted">
              Jméno a příjmení *
            </Label>
            <input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="field"
              placeholder="Jan Novák"
            />
          </div>
          <div>
            <Label htmlFor="email" className="text-ink-muted">
              Email *
            </Label>
            <input
              id="email"
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="field"
              placeholder="jan@email.cz"
            />
          </div>
          <div>
            <Label htmlFor="phone" className="text-ink-muted">
              Telefon *
            </Label>
            <input
              id="phone"
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="field"
              placeholder="+420 123 456 789"
            />
          </div>
          <div>
            <Label htmlFor="message" className="text-ink-muted">
              Popis zakázky
            </Label>
            <textarea
              id="message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="field min-h-24 resize-none"
              placeholder="Popište vaši představu..."
            />
          </div>
          <button type="submit" className="btn-solid w-full">
            Odeslat poptávku
          </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
