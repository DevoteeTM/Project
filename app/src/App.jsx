import { useState } from 'react'
import MovieForm from './components/MovieForm'
import FeedbackForm from './components/FeedbackForm'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: 'Интерстеллар',
      year: 2014,
      description: 'Путешествие через космос ради спасения человечества.',
    },
    {
      id: 2,
      title: 'Матрица',
      year: 1999,
      description: 'Хакер узнаёт, что привычный мир — это иллюзия.',
    },
    {
      id: 3,
      title: 'Унесённые призраками',
      year: 2001,
      description: 'Девочка ищет путь домой в загадочном мире духов.',
    },
  ])
  const [reviewsVisible, setReviewsVisible] = useState(true)
  const reviews = ['Отличное приложение', 'Всё работает понятно', 'Удобно пользоваться']

  const addMovie = (movie) => {
    setMovies((currentMovies) => [...currentMovies, movie])
  }

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <main className="movies-section">
        <MovieForm onAdd={addMovie} />
        <div className="movies-heading">
          <h2>Фильмы</h2>
          <p>Всего: {movies.length} фильмов</p>
        </div>
        <ul className="movie-list">
          {movies.map((movie) => (
            <li className="movie-card" key={movie.id}>
              <h3>{movie.title}</h3>
              <p className="movie-year">{movie.year}</p>
              {movie.description && <p>{movie.description}</p>}
            </li>
          ))}
        </ul>
      </main>

      <section id="reviews">
        <h2>Отзывы</h2>
        <button
          type="button"
          onClick={() => setReviewsVisible((visible) => !visible)}
        >
          {reviewsVisible ? 'Скрыть отзывы' : 'Показать отзывы'}
        </button>
        {reviewsVisible && (
          <ul>
            {reviews.map((review) => (
              <li key={review}>{review}</li>
            ))}
          </ul>
        )}
      </section>

      <section id="feedback">
        <FeedbackForm />
      </section>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
