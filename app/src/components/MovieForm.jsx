import { useState } from 'react'

const emptyForm = {
  title: '',
  year: '',
  description: '',
}

function MovieForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const title = form.title.trim()
    const yearText = form.year.trim()
    const year = Number(yearText)
    const nextErrors = {}
    const currentYear = new Date().getFullYear()

    if (!title) {
      nextErrors.title = 'Введите название фильма.'
    }

    if (
      !yearText ||
      Number.isNaN(year) ||
      !Number.isInteger(year) ||
      year <= 0 ||
      year > currentYear
    ) {
      nextErrors.year = `Введите целый год от 1 до ${currentYear}.`
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onAdd({
      id: Date.now(),
      title,
      year,
      description: form.description.trim(),
    })
    setForm(emptyForm)
    setErrors({})
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>Добавить фильм</h2>
      <label>
        Название фильма
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </label>
      <label>
        Год выпуска
        <input
          type="number"
          name="year"
          value={form.year}
          onChange={handleChange}
        />
        {errors.year && <span className="field-error">{errors.year}</span>}
      </label>
      <label>
        Описание (необязательно)
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="4"
        />
      </label>
      <button type="submit">Добавить фильм</button>
    </form>
  )
}

export default MovieForm
