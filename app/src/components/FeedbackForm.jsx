import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

const emptyForm = { name: '', email: '', message: '' }

function FeedbackForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    const nextErrors = {}

    if (!name) nextErrors.name = 'Введите имя.'
    if (!email) nextErrors.email = 'Введите электронную почту.'
    else if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = 'Проверьте формат электронной почты.'
    if (!message) nextErrors.message = 'Напишите сообщение.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitted(true)
    setForm(emptyForm)
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit} noValidate>
      <div className="feedback-form__heading">
        <h2>Обратная связь</h2>
        <p>Поделитесь впечатлениями о странице.</p>
      </div>
      <div className="feedback-form__fields">
        <div className="feedback-form__field">
          <Label htmlFor="feedback-name">Имя</Label>
          <Input id="feedback-name" name="name" type="text" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="feedback-form__field">
          <Label htmlFor="feedback-email">Электронная почта</Label>
          <Input id="feedback-email" name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
      </div>
      <div className="feedback-form__field">
        <Label htmlFor="feedback-message">Сообщение</Label>
        <textarea id="feedback-message" name="message" value={form.message} onChange={handleChange} rows="4" aria-invalid={Boolean(errors.message)} />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </div>
      <Button type="submit" size="lg">Отправить сообщение</Button>
      {submitted && <p className="feedback-success" role="status">Спасибо! Сообщение принято.</p>}
    </form>
  )
}

export default FeedbackForm
