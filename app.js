const STORAGE_KEY = "kinopolka.entries.v1";
const FAVORITES_STORAGE_KEY = "kinopolka.favorites.v1";
const TYPES = ["Фильм", "Сериал"];
const STATUSES = ["Хочу посмотреть", "Смотрю", "Просмотрено"];
const GENRES = [
  "Боевик",
  "Комедия",
  "Драма",
  "Фантастика",
  "Ужасы",
  "Триллер",
  "Приключения",
  "Детектив",
  "Мелодрама",
  "Фэнтези",
  "Мультфильм",
  "Документальный",
  "Криминал",
  "Военный",
  "Исторический",
  "Другое",
];
const DEFAULT_STATUS = STATUSES[0];
const VIDEO_SOURCE_TYPE = "cloudinary";
const TOP_MOVIES = [
  { title: "Побег из Шоушенка", year: 1994, genre: "Драма", score: "9,3", rating: 5, poster: "01-shawshank-redemption.jpg" },
  { title: "Крёстный отец", year: 1972, genre: "Криминал", score: "9,2", rating: 5, poster: "02-the-godfather.jpg" },
  { title: "Тёмный рыцарь", year: 2008, genre: "Боевик", score: "9,1", rating: 5, poster: "03-the-dark-knight.jpg" },
  { title: "Властелин колец: Возвращение короля", year: 2003, genre: "Фэнтези", score: "9,0", rating: 5, poster: "04-return-of-the-king.jpg" },
  { title: "Список Шиндлера", year: 1993, genre: "Драма", score: "9,0", rating: 5, poster: "05-schindlers-list.jpg" },
  { title: "Крёстный отец 2", year: 1974, genre: "Криминал", score: "9,0", rating: 5, poster: "06-the-godfather-part-ii.jpg" },
  { title: "12 разгневанных мужчин", year: 1957, genre: "Драма", score: "9,0", rating: 5, poster: "07-12-angry-men.jpg" },
  { title: "Властелин колец: Братство Кольца", year: 2001, genre: "Фэнтези", score: "8,9", rating: 4, poster: "08-fellowship-of-the-ring.jpg" },
  { title: "Начало", year: 2010, genre: "Фантастика", score: "8,8", rating: 4, poster: "09-inception.jpg" },
  { title: "Бойцовский клуб", year: 1999, genre: "Драма", score: "8,8", rating: 4, poster: "10-fight-club.jpg" },
  { title: "Форрест Гамп", year: 1994, genre: "Драма", score: "8,8", rating: 4, poster: "11-forrest-gump.jpg" },
  { title: "Криминальное чтиво", year: 1994, genre: "Криминал", score: "8,8", rating: 4, poster: "12-pulp-fiction.jpg" },
  { title: "Властелин колец: Две крепости", year: 2002, genre: "Фэнтези", score: "8,8", rating: 4, poster: "13-the-two-towers.jpg" },
  { title: "Хороший, плохой, злой", year: 1966, genre: "Вестерн", score: "8,8", rating: 4, poster: "14-good-bad-ugly.jpg" },
  { title: "Интерстеллар", year: 2014, genre: "Фантастика", score: "8,7", rating: 4, poster: "15-interstellar.jpg" },
  { title: "Матрица", year: 1999, genre: "Фантастика", score: "8,7", rating: 4, poster: "16-the-matrix.jpg" },
  { title: "Звёздные войны: Империя наносит ответный удар", year: 1980, genre: "Фантастика", score: "8,7", rating: 4, poster: "17-empire-strikes-back.jpg" },
  { title: "Чужой", year: 1979, genre: "Ужасы", score: "8,4", rating: 4, poster: "18-alien.jpg" },
  { title: "Бегущий по лезвию", year: 1982, genre: "Фантастика", score: "8,1", rating: 4, poster: "19-blade-runner.jpg" },
  { title: "Челюсти", year: 1975, genre: "Триллер", score: "8,1", rating: 4, poster: "20-jaws.jpg" },
];
const FEATURED_MOVIE = {
  ...TOP_MOVIES.find((movie) => movie.title === "Интерстеллар"),
  duration: "2 ч 49 мин",
  description:
    "Когда Земля становится непригодной для жизни, группа исследователей отправляется сквозь космос на поиски нового дома для человечества.",
};

const siteHeader = document.querySelector("#site-header");
const dialog = document.querySelector("#add-dialog");
const form = document.querySelector("#movie-form");
const cards = document.querySelector("#cards");
const emptyState = document.querySelector("#empty-state");
const emptyTitle = document.querySelector("#empty-title");
const emptyCopy = document.querySelector("#empty-copy");
const itemsCount = document.querySelector("#items-count");
const cardTemplate = document.querySelector("#card-template");
const description = document.querySelector("#description");
const descriptionCount = document.querySelector("#description-count");
const yearInput = document.querySelector("#year");
const formMessage = document.querySelector("#form-message");
const collectionToolbar = document.querySelector("#collection-toolbar");
const genreFilter = document.querySelector("#genre-filter");
const dialogEyebrow = document.querySelector("#dialog-eyebrow");
const dialogTitle = document.querySelector("#dialog-title");
const submitButton = document.querySelector("#submit-form");
const topMoviesList = document.querySelector("#top-movies-list");
const topMoviesCount = document.querySelector("#top-movies-count");
const topMoviesPrevious = document.querySelector("#top-movies-previous");
const topMoviesNext = document.querySelector("#top-movies-next");
const deleteDialog = document.querySelector("#delete-dialog");
const deleteDialogTitle = document.querySelector("#delete-dialog-title");
const deleteDialogCopy = document.querySelector("#delete-dialog-copy");
const deleteMessage = document.querySelector("#delete-message");
const cancelDeleteButton = document.querySelector("#cancel-delete");
const confirmDeleteButton = document.querySelector("#confirm-delete");
const heroBackdrop = document.querySelector("#hero-backdrop");
const heroTitle = document.querySelector("#page-title");
const heroScore = document.querySelector("#hero-score");
const heroYear = document.querySelector("#hero-year");
const heroGenre = document.querySelector("#hero-genre");
const heroDuration = document.querySelector("#hero-duration");
const heroDescription = document.querySelector("#hero-description");
const heroWatchLink = document.querySelector("#hero-watch");
const heroTrailerLink = document.querySelector("#hero-trailer");
const heroAddButton = document.querySelector("#hero-add");
const filmVideoUrlInput = document.querySelector("#filmVideoUrl");
const trailerVideoUrlInput = document.querySelector("#trailerVideoUrl");
const playerDialog = document.querySelector("#player-dialog");
const playerMode = document.querySelector("#player-mode");
const playerTitle = document.querySelector("#player-title");
const playerVideo = document.querySelector("#player-video");
const playerMessage = document.querySelector("#player-message");
const playerPlay = document.querySelector("#player-play");
const playerSeek = document.querySelector("#player-seek");
const playerTime = document.querySelector("#player-time");
const playerVolume = document.querySelector("#player-volume");
const playerFullscreen = document.querySelector("#player-fullscreen");
const heroFavoriteButton = document.querySelector("#hero-favorite");
const heroDetailsButton = document.querySelector("#hero-details");
const favoritesCards = document.querySelector("#favorites-cards");
const favoritesEmpty = document.querySelector("#favorites-empty");
const favoritesCount = document.querySelector("#favorites-count");
const movieDetailsDialog = document.querySelector("#movie-details-dialog");
const movieDetailsPoster = document.querySelector("#movie-details-poster");
const movieDetailsPlaceholder = document.querySelector("#movie-details-placeholder");
const movieDetailsType = document.querySelector("#movie-details-type");
const movieDetailsTitle = document.querySelector("#movie-details-title");
const movieDetailsMeta = document.querySelector("#movie-details-meta");
const movieDetailsGenres = document.querySelector("#movie-details-genres");
const movieDetailsDescription = document.querySelector("#movie-details-description");
const movieDetailsRating = document.querySelector("#movie-details-rating");
const movieDetailsWatch = document.querySelector("#movie-details-watch");
const movieDetailsTrailer = document.querySelector("#movie-details-trailer");
const movieDetailsFavorite = document.querySelector("#movie-details-favorite");
const movieDetailsEdit = document.querySelector("#movie-details-edit");
const closeMovieDetailsButton = document.querySelector("#close-movie-details");

const maximumYear = 2026;
yearInput.max = String(maximumYear);

let entries = loadEntries();
let editingId = null;
let pendingDeleteId = null;
let playerReturnFocus = null;
let favorites = loadFavorites();
let selectedMovie = null;
let movieDetailsReturnFocus = null;

function normalizeGenres(entry) {
  if (Array.isArray(entry.genres)) {
    return [...new Set(entry.genres.filter((genre) => GENRES.includes(genre)))];
  }

  // Entries created before multi-genre support used a single free-text `genre` value.
  if (typeof entry.genre === "string" && entry.genre.trim()) {
    const legacyGenre = entry.genre.trim();
    return [GENRES.includes(legacyGenre) ? legacyGenre : "Другое"];
  }

  return [];
}

function normalizeVideoSources(entry) {
  const sources = entry?.videoSources;
  if (!sources || typeof sources !== "object") return {};

  return ["film", "trailer"].reduce((result, mode) => {
    const source = sources[mode];
    if (!source || typeof source !== "object" || source.type !== VIDEO_SOURCE_TYPE || !isCloudinaryVideoUrl(source.url)) {
      return result;
    }

    result[mode] = { type: VIDEO_SOURCE_TYPE, url: source.url };
    return result;
  }, {});
}

function isCloudinaryVideoUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;

  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (url.hostname === "res.cloudinary.com" || url.hostname.endsWith(".cloudinary.com")) &&
      url.pathname.includes("/video/")
    );
  } catch {
    return false;
  }
}

function loadEntries() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];

    return stored.filter(isStoredEntryValid).map((entry) => ({
      ...entry,
      genres: normalizeGenres(entry),
      videoSources: normalizeVideoSources(entry),
      status: STATUSES.includes(entry.status) ? entry.status : DEFAULT_STATUS,
      rating: normalizeRating(entry.rating),
    }));
  } catch {
    return [];
  }
}

function isStoredEntryValid(entry) {
  return (
    entry &&
    typeof entry.id === "string" &&
    typeof entry.title === "string" &&
    entry.title.trim().length > 0 &&
    TYPES.includes(entry.type)
  );
}

function normalizeRating(rating) {
  const numericRating = Number(rating);
  return Number.isInteger(numericRating) && numericRating >= 1 && numericRating <= 5 ? numericRating : null;
}

function saveEntries() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

function loadFavorites() {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) || "[]");
    return Array.isArray(stored) ? [...new Set(stored.filter((id) => typeof id === "string"))] : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    return true;
  } catch {
    return false;
  }
}

function getMovieId(movie) {
  return movie?.source === "entry" ? `entry:${movie.id}` : `top:${movie.title}`;
}

function getMovieById(movieId) {
  if (movieId.startsWith("entry:")) {
    const entry = entries.find((item) => item.id === movieId.slice("entry:".length));
    return entry ? { ...entry, source: "entry" } : null;
  }

  if (movieId.startsWith("top:")) {
    const topMovie = TOP_MOVIES.find((movie) => movie.title === movieId.slice("top:".length));
    return topMovie ? { ...topMovie, source: "top" } : null;
  }

  return null;
}

function isFavorite(movie) {
  return favorites.includes(getMovieId(movie));
}

function updateFavoriteButton(button, movie) {
  const favorite = isFavorite(movie);
  button.setAttribute("aria-pressed", String(favorite));
  button.setAttribute("aria-label", `${favorite ? "Убрать из избранного" : "Добавить в избранное"}: ${movie.title}`);
  button.textContent = favorite ? "♥ В избранном" : "♡ В избранное";
  button.classList.toggle("is-favorite", favorite);
}

function toggleFavorite(movie) {
  const movieId = getMovieId(movie);
  const wasFavorite = favorites.includes(movieId);
  const previousFavorites = [...favorites];
  favorites = wasFavorite
    ? favorites.filter((id) => id !== movieId)
    : [...favorites, movieId];

  if (!saveFavorites()) {
    favorites = previousFavorites;
    return;
  }

  renderFavoriteButtons(movie);
  renderFavorites();
}

function renderFavoriteButtons(movie) {
  document.querySelectorAll(".favorite-button").forEach((button) => {
    if (button.dataset.movieId === getMovieId(movie)) updateFavoriteButton(button, movie);
  });
}

function createMovieGenres(movie) {
  const genres = Array.isArray(movie.genres) ? movie.genres : movie.genre ? [movie.genre] : [];
  return genres;
}

function getMoviePoster(movie) {
  return movie.source === "top" ? `images/${movie.poster}` : movie.posterUrl;
}

function pluralizeEntries(count) {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return `${count} записей`;
  if (last === 1) return `${count} запись`;
  if (last >= 2 && last <= 4) return `${count} записи`;
  return `${count} записей`;
}

function createGenreTag(genre, isEmpty = false) {
  const tag = document.createElement("span");
  tag.className = `genre-tag${isEmpty ? " genre-tag--empty" : ""}`;
  tag.textContent = genre;
  return tag;
}

function renderHero() {
  heroBackdrop.src = `images/${FEATURED_MOVIE.poster}`;
  heroTitle.textContent = FEATURED_MOVIE.title;
  heroScore.textContent = `${FEATURED_MOVIE.score} / 10`;
  heroYear.textContent = FEATURED_MOVIE.year;
  heroGenre.textContent = FEATURED_MOVIE.genre;
  heroDuration.textContent = FEATURED_MOVIE.duration;
  heroDescription.textContent = FEATURED_MOVIE.description;
  heroWatchLink.setAttribute(
    "aria-label",
    `Открыть встроенный просмотр фильма «${FEATURED_MOVIE.title}»`,
  );
  heroTrailerLink.setAttribute(
    "aria-label",
    `Открыть встроенный трейлер фильма «${FEATURED_MOVIE.title}»`,
  );
  const featuredMovie = { ...FEATURED_MOVIE, source: "top" };
  heroFavoriteButton.dataset.movieId = getMovieId(featuredMovie);
  updateFavoriteButton(heroFavoriteButton, featuredMovie);
  heroDetailsButton.addEventListener("click", () => openMovieDetails(featuredMovie));
  heroFavoriteButton.addEventListener("click", () => toggleFavorite(featuredMovie));
}

function getVideoSource(movie, mode) {
  const source = normalizeVideoSources(movie)[mode];
  return source?.type === VIDEO_SOURCE_TYPE ? source : null;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const totalSeconds = Math.floor(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function updatePlayerTime() {
  const current = formatTime(playerVideo.currentTime);
  const duration = formatTime(playerVideo.duration);
  playerTime.textContent = `${current} / ${duration}`;
  playerSeek.value = playerVideo.duration ? String((playerVideo.currentTime / playerVideo.duration) * 100) : "0";
}

function resetPlayer() {
  playerVideo.pause();
  playerVideo.removeAttribute("src");
  playerVideo.load();
  playerVideo.controls = false;
  playerMessage.textContent = "";
  playerPlay.disabled = true;
  playerSeek.disabled = true;
  playerVolume.disabled = true;
  playerFullscreen.disabled = true;
  playerPlay.textContent = "Воспроизвести";
  playerTime.textContent = "0:00 / 0:00";
  playerSeek.value = "0";
}

function showPlayerDialog() {
  if (typeof playerDialog.showModal === "function") {
    playerDialog.showModal();
  } else {
    playerDialog.setAttribute("open", "");
    playerDialog.classList.add("is-open");
  }
}

function openPlayer(movie, mode) {
  playerReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  resetPlayer();
  const modeLabel = mode === "trailer" ? "Трейлер" : "Фильм";
  const source = getVideoSource(movie, mode);
  playerMode.textContent = modeLabel;
  playerTitle.textContent = movie.title;

  if (!source) {
    playerMessage.textContent = "Видео пока недоступно: для этой записи нет разрешённого Cloudinary-источника.";
    showPlayerDialog();
    requestAnimationFrame(() => document.querySelector("#close-player").focus());
    return;
  }

  playerVideo.src = source.url;
  playerVideo.controls = false;
  playerPlay.disabled = false;
  playerSeek.disabled = false;
  playerVolume.disabled = false;
  playerFullscreen.disabled = false;
  playerMessage.textContent = "Нажмите «Воспроизвести», чтобы начать просмотр.";
  showPlayerDialog();
  playerVideo.play().catch(() => {
    playerMessage.textContent = "Нажмите «Воспроизвести», чтобы начать просмотр.";
  });
  requestAnimationFrame(() => playerPlay.focus());
}

function closePlayer() {
  if (typeof playerDialog.close === "function" && playerDialog.open) {
    playerDialog.close();
  } else {
    playerDialog.removeAttribute("open");
    playerDialog.classList.remove("is-open");
  }
  resetPlayer();
  playerReturnFocus?.focus();
  playerReturnFocus = null;
}

function togglePlayerPlayback() {
  if (!playerVideo.src) return;
  if (playerVideo.paused) {
    playerVideo.play().catch(() => {
      playerMessage.textContent = "Не удалось запустить видео. Проверьте доступность Cloudinary-источника.";
    });
  } else {
    playerVideo.pause();
  }
}

function updateHeaderAppearance() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}

function renderTopMovies() {
  const ratedMovies = entries
    .filter((entry) => entry.type === "Фильм" && normalizeRating(entry.rating))
    .sort((first, second) => {
      const ratingDifference = normalizeRating(second.rating) - normalizeRating(first.rating);
      if (ratingDifference !== 0) return ratingDifference;

      const firstTime = Date.parse(first.ratingUpdatedAt || first.updatedAt || first.createdAt || "") || 0;
      const secondTime = Date.parse(second.ratingUpdatedAt || second.updatedAt || second.createdAt || "") || 0;
      if (secondTime !== firstTime) return secondTime - firstTime;

      return first.title.localeCompare(second.title, "ru");
    })
    .slice(0, 20);

  topMoviesList.replaceChildren();
  topMoviesCount.textContent = `${ratedMovies.length} ${ratedMovies.length === 1 ? "фильм" : "фильмов"}`;

  if (ratedMovies.length === 0) {
    const emptyTop = document.createElement("p");
    emptyTop.className = "top-movies__empty";
    emptyTop.textContent = "Оцените фильмы — здесь появится ваш топ.";
    topMoviesList.append(emptyTop);
    updateTopMovieArrows();
    return;
  }

  ratedMovies.forEach((movie, index) => {
    const card = document.createElement("article");
    card.className = "top-movie-card";

    const poster = document.createElement("div");
    poster.className = "top-movie-card__poster";

    if (movie.posterUrl) {
      const image = document.createElement("img");
      image.src = movie.posterUrl;
      image.alt = `Постер фильма «${movie.title}»`;
      image.loading = index < 4 ? "eager" : "lazy";
      image.draggable = false;
      poster.append(image);
    } else {
      const placeholder = document.createElement("span");
      placeholder.className = "top-movie-card__placeholder";
      placeholder.setAttribute("aria-hidden", "true");
      placeholder.textContent = "★";
      poster.append(placeholder);
    }

    const body = document.createElement("div");
    body.className = "top-movie-card__body";

    const meta = document.createElement("p");
    meta.className = "top-movie-card__meta";
    meta.textContent = `${index + 1} место${movie.year ? ` · ${movie.year}` : ""}`;

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const rating = document.createElement("div");
    rating.className = "top-movie-card__rating";

    const stars = document.createElement("span");
    stars.className = "top-movie-card__stars";
    stars.setAttribute("aria-label", `Оценка: ${movie.rating} из 5 звёзд`);
    stars.textContent = "★".repeat(movie.rating);

    rating.append(stars);
    const actions = document.createElement("div");
    actions.className = "top-movie-card__actions";
    const entryMovie = { ...movie, source: "entry" };
    const detailsButton = document.createElement("button");
    detailsButton.className = "button top-movie-card__details";
    detailsButton.type = "button";
    detailsButton.textContent = "Подробнее";
    detailsButton.addEventListener("click", () => openMovieDetails(entryMovie));
    const favoriteButton = document.createElement("button");
    favoriteButton.className = "button top-movie-card__favorite favorite-button";
    favoriteButton.type = "button";
    favoriteButton.dataset.movieId = getMovieId(entryMovie);
    favoriteButton.setAttribute("aria-label", `Добавить в избранное: ${entryMovie.title}`);
    updateFavoriteButton(favoriteButton, entryMovie);
    favoriteButton.addEventListener("click", () => toggleFavorite(entryMovie));
    actions.append(detailsButton, favoriteButton);
    body.append(meta, title, rating, actions, createTopMovieLink(entryMovie, "trailer"), createTopMovieLink(entryMovie, "film"));
    card.append(poster, body);
    topMoviesList.append(card);
  });

  updateTopMovieArrows();
}

function updateTopMovieArrows() {
  const maximumScroll = topMoviesList.scrollWidth - topMoviesList.clientWidth;
  topMoviesPrevious.disabled = topMoviesList.scrollLeft <= 1;
  topMoviesNext.disabled = topMoviesList.scrollLeft >= maximumScroll - 1;
}

function createTopMovieLink(movie, mode) {
  const query = [movie.title, movie.year, mode === "trailer" ? "официальный трейлер" : ""]
    .filter(Boolean)
    .join(" ");
  const link = document.createElement("a");
  link.className = mode === "trailer" ? "top-movie-card__trailer-link" : "top-movie-card__watch-link";
  link.href = mode === "trailer"
    ? `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
    : `https://www.kinopoisk.ru/index.php?kp_query=${encodeURIComponent(query)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = mode === "trailer" ? "Смотреть трейлер" : "Смотреть фильм";
  link.setAttribute("aria-label", `${link.textContent}: ${movie.title}${movie.year ? `, ${movie.year}` : ""}`);
  return link;
}

function scrollTopMovies(direction) {
  topMoviesList.scrollBy({
    left: direction * Math.max(topMoviesList.clientWidth * 0.8, 220),
    behavior: "smooth",
  });
}

function enableTopMoviesDragging() {
  let pointerStart = 0;
  let scrollStart = 0;
  let dragging = false;

  topMoviesList.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragging = true;
    pointerStart = event.clientX;
    scrollStart = topMoviesList.scrollLeft;
    topMoviesList.classList.add("is-dragging");
    topMoviesList.setPointerCapture(event.pointerId);
  });

  topMoviesList.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    topMoviesList.scrollLeft = scrollStart - (event.clientX - pointerStart);
  });

  const stopDragging = (event) => {
    if (!dragging) return;
    dragging = false;
    topMoviesList.classList.remove("is-dragging");
    if (topMoviesList.hasPointerCapture(event.pointerId)) {
      topMoviesList.releasePointerCapture(event.pointerId);
    }
  };

  topMoviesList.addEventListener("pointerup", stopDragging);
  topMoviesList.addEventListener("pointercancel", stopDragging);
}

function renderEntries() {
  const selectedGenre = genreFilter.value;
  const visibleEntries = selectedGenre
    ? entries.filter((entry) => normalizeGenres(entry).includes(selectedGenre))
    : entries;

  cards.replaceChildren();
  collectionToolbar.hidden = entries.length === 0;
  emptyState.hidden = visibleEntries.length > 0;
  cards.hidden = visibleEntries.length === 0;

  if (selectedGenre) {
    itemsCount.textContent = `${visibleEntries.length} из ${pluralizeEntries(entries.length)}`;
  } else {
    itemsCount.textContent = pluralizeEntries(entries.length);
  }

  if (entries.length === 0) {
    emptyTitle.textContent = "Пока здесь пусто";
    emptyCopy.textContent = "Добавьте первый фильм или сериал — он появится в вашей коллекции.";
  } else if (visibleEntries.length === 0) {
    emptyTitle.textContent = "Ничего не найдено";
    emptyCopy.textContent = `В коллекции пока нет записей в жанре «${selectedGenre}».`;
  }

  visibleEntries.forEach((entry) => {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const image = card.querySelector("img");
    const type = card.querySelector(".card__type");
    const meta = card.querySelector(".card__meta");
    const title = card.querySelector(".card__title");
    const genreList = card.querySelector(".card__genres");
    const cardDescription = card.querySelector(".card__description");
    const ratingControls = card.querySelector(".card__rating");
    const ratingStars = [...card.querySelectorAll(".card__rating-star")];
    const ratingReset = card.querySelector(".card__rating-reset");
    const ratingStatus = card.querySelector(".card__rating-status");
    const status = card.querySelector(".card__status");
    const editButton = card.querySelector(".card__edit");
    const deleteButton = card.querySelector(".card__delete");
    const detailsButton = card.querySelector(".card__details");
    const favoriteButton = card.querySelector(".card__favorite");
    const entryGenres = normalizeGenres(entry);
    const entryMovie = { ...entry, source: "entry" };

    type.textContent = entry.type;
    meta.textContent = entry.year || "Год не указан";
    title.textContent = entry.title;
    cardDescription.textContent = entry.description || "Описание не добавлено.";
    const rating = normalizeRating(entry.rating);
    ratingStatus.textContent = rating ? `${"★".repeat(rating)} (${rating}/5)` : "Не оценено";
    ratingControls.setAttribute("aria-label", `Оценка записи «${entry.title}»`);
    ratingStars.forEach((star) => {
      const value = Number(star.dataset.rating);
      star.classList.toggle("is-selected", Boolean(rating && value <= rating));
      star.setAttribute("aria-pressed", String(value === rating));
      star.addEventListener("click", () => updateRating(entry.id, value));
    });
    ratingReset.addEventListener("click", () => updateRating(entry.id, null));
    status.value = STATUSES.includes(entry.status) ? entry.status : DEFAULT_STATUS;
    status.setAttribute("aria-label", `Статус «${entry.title}»`);
    editButton.setAttribute("aria-label", `Редактировать «${entry.title}»`);
    deleteButton.setAttribute("aria-label", `Удалить «${entry.title}»`);
    detailsButton.setAttribute("aria-label", `Открыть подробности: ${entry.title}`);
    favoriteButton.setAttribute("aria-label", `Добавить в избранное: ${entry.title}`);
    favoriteButton.dataset.movieId = getMovieId(entryMovie);
    updateFavoriteButton(favoriteButton, entryMovie);
    image.alt = `Постер фильма или сериала «${entry.title}»`;

    if (entryGenres.length > 0) {
      entryGenres.forEach((genre) => genreList.append(createGenreTag(genre)));
    } else {
      genreList.append(createGenreTag("Жанр не указан", true));
    }

    if (entry.posterUrl) {
      image.src = entry.posterUrl;
      image.addEventListener("error", () => image.classList.add("is-broken"), { once: true });
    }

    status.addEventListener("change", () => updateStatus(entry.id, status.value, status));
    editButton.addEventListener("click", () => openForm(entry));
    deleteButton.addEventListener("click", () => openDeleteDialog(entry));
    detailsButton.addEventListener("click", () => openMovieDetails(entryMovie));
    favoriteButton.addEventListener("click", () => toggleFavorite(entryMovie));
    cards.append(card);
  });
}

function renderFavorites() {
  const favoriteMovies = favorites.map(getMovieById).filter(Boolean);
  favoritesCards.replaceChildren();
  favoritesEmpty.hidden = favoriteMovies.length > 0;
  favoritesCards.hidden = favoriteMovies.length === 0;
  favoritesCount.textContent = `${favoriteMovies.length} ${favoriteMovies.length === 1 ? "фильм" : "фильмов"}`;

  favoriteMovies.forEach((movie) => favoritesCards.append(createFavoriteCard(movie)));
}

function createFavoriteCard(movie) {
  const card = document.createElement("article");
  card.className = "card favorite-card";

  const poster = document.createElement("div");
  poster.className = "card__poster";
  const image = document.createElement("img");
  image.alt = `Постер фильма или сериала «${movie.title}»`;
  image.loading = "lazy";
  const posterUrl = getMoviePoster(movie);
  if (posterUrl) {
    image.src = posterUrl;
    image.addEventListener("error", () => image.classList.add("is-broken"), { once: true });
  }
  const placeholder = document.createElement("span");
  placeholder.className = "card__placeholder";
  placeholder.setAttribute("aria-hidden", "true");
  placeholder.textContent = "▶";
  poster.append(image, placeholder);

  const body = document.createElement("div");
  body.className = "card__body";
  const meta = document.createElement("p");
  meta.className = "card__meta";
  meta.textContent = `${movie.type || "Фильм"}${movie.year ? ` · ${movie.year}` : ""}`;
  const title = document.createElement("h3");
  title.className = "card__title";
  title.textContent = movie.title;
  const genres = document.createElement("div");
  genres.className = "card__genres";
  const movieGenres = createMovieGenres(movie);
  (movieGenres.length ? movieGenres : ["Жанр не указан"]).forEach((genre) => genres.append(createGenreTag(genre, genre === "Жанр не указан")));
  const movieDescription = document.createElement("p");
  movieDescription.className = "card__description";
  movieDescription.textContent = movie.description || "Описание не добавлено.";
  const actions = document.createElement("div");
  actions.className = "card__quick-actions";
  const detailsButton = document.createElement("button");
  detailsButton.className = "button card__details";
  detailsButton.type = "button";
  detailsButton.textContent = "Подробнее";
  detailsButton.addEventListener("click", () => openMovieDetails(movie));
  const favoriteButton = document.createElement("button");
  favoriteButton.className = "button card__favorite favorite-button";
  favoriteButton.type = "button";
  favoriteButton.dataset.movieId = getMovieId(movie);
  favoriteButton.setAttribute("aria-label", `Убрать из избранного: ${movie.title}`);
  updateFavoriteButton(favoriteButton, movie);
  favoriteButton.addEventListener("click", () => toggleFavorite(movie));
  actions.append(detailsButton, favoriteButton);
  body.append(meta, title, genres, movieDescription, actions);
  card.append(poster, body);
  return card;
}

function openMovieDetails(movie) {
  selectedMovie = movie;
  movieDetailsReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  movieDetailsType.textContent = movie.type || "Фильм";
  movieDetailsTitle.textContent = movie.title;
  movieDetailsMeta.textContent = [movie.year || "Год не указан", movie.duration].filter(Boolean).join(" · ");
  movieDetailsGenres.replaceChildren();
  const genres = createMovieGenres(movie);
  (genres.length ? genres : ["Жанр не указан"]).forEach((genre) => movieDetailsGenres.append(createGenreTag(genre, genre === "Жанр не указан")));
  movieDetailsDescription.textContent = movie.description || "Описание не добавлено.";
  movieDetailsRating.textContent = movie.rating
    ? `Оценка: ${"★".repeat(movie.rating)} (${movie.rating}/5)`
    : movie.score
      ? `Рейтинг: ${movie.score} / 10`
      : "Не оценено";
  const posterUrl = getMoviePoster(movie);
  movieDetailsPoster.classList.toggle("is-broken", !posterUrl);
  movieDetailsPoster.alt = `Постер фильма или сериала «${movie.title}»`;
  if (posterUrl) {
    movieDetailsPoster.src = posterUrl;
  } else {
    movieDetailsPoster.removeAttribute("src");
  }
  movieDetailsPoster.onerror = () => {
    movieDetailsPoster.classList.add("is-broken");
    movieDetailsPlaceholder.hidden = false;
  };
  movieDetailsPlaceholder.hidden = Boolean(posterUrl);
  movieDetailsEdit.hidden = movie.source !== "entry";
  movieDetailsFavorite.dataset.movieId = getMovieId(movie);
  updateFavoriteButton(movieDetailsFavorite, movie);
  if (typeof movieDetailsDialog.showModal === "function") movieDetailsDialog.showModal();
  else movieDetailsDialog.setAttribute("open", "");
  requestAnimationFrame(() => closeMovieDetailsButton.focus());
}

function closeMovieDetails() {
  if (movieDetailsDialog.open) movieDetailsDialog.close();
  else movieDetailsDialog.removeAttribute("open");
  movieDetailsReturnFocus?.focus();
  movieDetailsReturnFocus = null;
  selectedMovie = null;
}

function openMovieExternal(movie, mode) {
  const link = createTopMovieLink(movie, mode);
  window.open(link.href, "_blank", "noopener,noreferrer");
}

function updateRating(id, nextRating) {
  const entry = entries.find((item) => item.id === id);
  const normalizedRating = nextRating === null ? null : normalizeRating(nextRating);
  if (!entry || (nextRating !== null && normalizedRating === null)) return;

  const previousRating = normalizeRating(entry.rating);
  const previousRatingUpdatedAt = entry.ratingUpdatedAt;
  entry.rating = normalizedRating;
  entry.ratingUpdatedAt = new Date().toISOString();
  if (!saveEntries()) {
    entry.rating = previousRating;
    entry.ratingUpdatedAt = previousRatingUpdatedAt;
    return;
  }

  renderTopMovies();
  renderEntries();
  renderFavorites();
}

function updateStatus(id, nextStatus, select) {
  if (!STATUSES.includes(nextStatus)) return;

  const entry = entries.find((item) => item.id === id);
  if (!entry) return;

  const previousStatus = entry.status;
  entry.status = nextStatus;
  if (!saveEntries()) {
    entry.status = previousStatus;
    select.value = previousStatus;
    window.alert("Не удалось сохранить новый статус. Проверьте настройки браузера и попробуйте ещё раз.");
  }
}

function openDeleteDialog(entry) {
  pendingDeleteId = entry.id;
  deleteDialogTitle.textContent = `Удалить «${entry.title}»?`;
  deleteDialogCopy.textContent =
    "Запись и все сохранённые в ней данные будут удалены из коллекции. Это действие нельзя отменить.";
  deleteMessage.textContent = "";
  deleteDialog.showModal();
  requestAnimationFrame(() => cancelDeleteButton.focus());
}

function closeDeleteDialog() {
  if (deleteDialog.open) deleteDialog.close();
  pendingDeleteId = null;
  deleteMessage.textContent = "";
}

function deleteEntry() {
  const index = entries.findIndex((entry) => entry.id === pendingDeleteId);
  if (index === -1) {
    deleteMessage.textContent = "Запись не найдена. Закройте окно и попробуйте ещё раз.";
    return;
  }

  const [removedEntry] = entries.splice(index, 1);
  if (!saveEntries()) {
    entries.splice(index, 0, removedEntry);
    deleteMessage.textContent = "Не удалось удалить запись. Проверьте настройки браузера и попробуйте ещё раз.";
    return;
  }

  closeDeleteDialog();
  favorites = favorites.filter((favoriteId) => favoriteId !== `entry:${removedEntry.id}`);
  saveFavorites();
  renderEntries();
  renderFavorites();
}

function fillForm(entry) {
  form.elements.type.value = entry.type;
  form.elements.title.value = entry.title;
  form.elements.year.value = entry.year || "";
  form.elements.status.value = STATUSES.includes(entry.status) ? entry.status : DEFAULT_STATUS;
  form.elements.posterUrl.value = entry.posterUrl || "";
  form.elements.description.value = entry.description || "";
  filmVideoUrlInput.value = entry.videoSources?.film?.url || "";
  trailerVideoUrlInput.value = entry.videoSources?.trailer?.url || "";

  const selectedGenres = normalizeGenres(entry);
  form.querySelectorAll('input[name="genres"]').forEach((checkbox) => {
    checkbox.checked = selectedGenres.includes(checkbox.value);
  });

  descriptionCount.textContent = `${description.value.length} / 2000`;
}

function openForm(entry = null) {
  form.reset();
  clearValidation();
  editingId = entry?.id || null;

  if (entry) {
    fillForm(entry);
    dialogEyebrow.textContent = "Редактирование";
    dialogTitle.textContent = "Изменить запись";
    submitButton.textContent = "Сохранить изменения";
  } else {
    descriptionCount.textContent = "0 / 2000";
    filmVideoUrlInput.value = "";
    trailerVideoUrlInput.value = "";
    dialogEyebrow.textContent = "Новая запись";
    dialogTitle.textContent = "Добавить в коллекцию";
    submitButton.textContent = "Добавить в коллекцию";
  }

  dialog.showModal();
  requestAnimationFrame(() => document.querySelector("#title").focus());
}

function closeForm() {
  if (dialog.open) dialog.close();
  form.reset();
  editingId = null;
  descriptionCount.textContent = "0 / 2000";
  clearValidation();
}

function clearValidation() {
  formMessage.textContent = "";
  form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  form.querySelectorAll("[data-error-for]").forEach((error) => {
    error.textContent = "";
  });
}

function setFieldError(fieldName, message) {
  const field = form.elements[fieldName];
  const input = field instanceof RadioNodeList ? field[0] : field;
  input?.setAttribute("aria-invalid", "true");
  const error = form.querySelector(`[data-error-for="${fieldName}"]`);
  if (error) error.textContent = message;
}

function validate(values) {
  const errors = {};

  if (!values.title) {
    errors.title = "Введите название фильма или сериала.";
  } else if (values.title.length > 200) {
    errors.title = "Название не должно быть длиннее 200 символов.";
  }

  if (!TYPES.includes(values.type)) {
    errors.type = "Выберите фильм или сериал.";
  }

  if (!STATUSES.includes(values.status)) {
    errors.status = "Выберите допустимый статус просмотра.";
  }

  if (!values.genres.every((genre) => GENRES.includes(genre))) {
    errors.genres = "Выберите жанры из предложенного списка.";
  }

  if (values.year) {
    const numericYear = Number(values.year);
    if (!Number.isInteger(numericYear) || numericYear < 1888 || numericYear > maximumYear) {
      errors.year = `Укажите целый год от 1888 до ${maximumYear}.`;
    }
  }

  if (values.description.length > 2000) {
    errors.description = "Описание не должно быть длиннее 2000 символов.";
  }

  if (values.posterUrl) {
    try {
      const url = new URL(values.posterUrl);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error("Unsupported protocol");
    } catch {
      errors.posterUrl = "Введите корректную ссылку, начинающуюся с http:// или https://.";
    }
  }

  ["filmVideoUrl", "trailerVideoUrl"].forEach((fieldName) => {
    if (values[fieldName] && !isCloudinaryVideoUrl(values[fieldName])) {
      errors[fieldName] = "Укажите HTTPS-ссылку Cloudinary на видео из папки /video/.";
    }
  });

  return errors;
}

function valuesFromForm() {
  const formData = new FormData(form);
  return {
    type: String(formData.get("type") || ""),
    title: String(formData.get("title") || "").trim(),
    year: String(formData.get("year") || "").trim(),
    genres: [...new Set(formData.getAll("genres").map(String))],
    status: String(formData.get("status") || DEFAULT_STATUS),
    posterUrl: String(formData.get("posterUrl") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    filmVideoUrl: String(formData.get("filmVideoUrl") || "").trim(),
    trailerVideoUrl: String(formData.get("trailerVideoUrl") || "").trim(),
  };
}

function videoSourcesFromValues(values) {
  const videoSources = {};
  if (values.filmVideoUrl) videoSources.film = { type: VIDEO_SOURCE_TYPE, url: values.filmVideoUrl };
  if (values.trailerVideoUrl) videoSources.trailer = { type: VIDEO_SOURCE_TYPE, url: values.trailerVideoUrl };
  return videoSources;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearValidation();

  const values = valuesFromForm();
  const errors = validate(values);

  if (Object.keys(errors).length > 0) {
    Object.entries(errors).forEach(([field, message]) => setFieldError(field, message));
    formMessage.textContent = "Проверьте выделенные поля.";
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    firstInvalid?.focus();
    return;
  }

  if (editingId) {
    const index = entries.findIndex((entry) => entry.id === editingId);
    if (index === -1) {
      formMessage.textContent = "Запись не найдена. Закройте форму и попробуйте ещё раз.";
      return;
    }

    const previousEntry = entries[index];
    const { filmVideoUrl, trailerVideoUrl, ...entryValues } = values;
    entries[index] = {
      ...previousEntry,
      ...entryValues,
      videoSources: videoSourcesFromValues(values),
      updatedAt: new Date().toISOString(),
    };
    if (!saveEntries()) {
      entries[index] = previousEntry;
      formMessage.textContent = "Не удалось сохранить изменения. Проверьте настройки браузера и попробуйте ещё раз.";
      return;
    }
  } else {
    const { filmVideoUrl, trailerVideoUrl, ...entryValues } = values;
    const entry = {
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      ...entryValues,
      videoSources: videoSourcesFromValues(values),
      status: values.status || DEFAULT_STATUS,
      createdAt: new Date().toISOString(),
    };

    entries = [entry, ...entries];
    if (!saveEntries()) {
      entries.shift();
      formMessage.textContent = "Не удалось сохранить запись. Проверьте настройки браузера и попробуйте ещё раз.";
      return;
    }
  }

  renderEntries();
  renderFavorites();
  closeForm();
});

description.addEventListener("input", () => {
  descriptionCount.textContent = `${description.value.length} / 2000`;
});

form.addEventListener("input", (event) => {
  const field = event.target;
  if (!(field instanceof HTMLElement) || !field.getAttribute("name")) return;
  field.removeAttribute("aria-invalid");
  const error = form.querySelector(`[data-error-for="${field.getAttribute("name")}"]`);
  if (error) error.textContent = "";
  formMessage.textContent = "";
});

genreFilter.addEventListener("change", renderEntries);
window.addEventListener("scroll", updateHeaderAppearance, { passive: true });
topMoviesPrevious.addEventListener("click", () => scrollTopMovies(-1));
topMoviesNext.addEventListener("click", () => scrollTopMovies(1));
topMoviesList.addEventListener("scroll", updateTopMovieArrows, { passive: true });
topMoviesList.addEventListener(
  "wheel",
  (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    topMoviesList.scrollLeft += event.deltaY;
  },
  { passive: false },
);
topMoviesList.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    scrollTopMovies(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    scrollTopMovies(1);
  }
});
document.querySelector("#open-form").addEventListener("click", () => openForm());
heroAddButton.addEventListener("click", () => openForm());
heroWatchLink.addEventListener("click", () => openPlayer(FEATURED_MOVIE, "film"));
heroTrailerLink.addEventListener("click", () => openPlayer(FEATURED_MOVIE, "trailer"));
document.querySelector("#empty-add").addEventListener("click", () => openForm());
document.querySelector("#close-form").addEventListener("click", closeForm);
document.querySelector("#cancel-form").addEventListener("click", closeForm);
document.querySelector("#close-delete").addEventListener("click", closeDeleteDialog);
cancelDeleteButton.addEventListener("click", closeDeleteDialog);
confirmDeleteButton.addEventListener("click", deleteEntry);
document.querySelector("#close-player").addEventListener("click", closePlayer);
playerPlay.addEventListener("click", togglePlayerPlayback);
playerVideo.addEventListener("play", () => {
  playerPlay.textContent = "Пауза";
  playerMessage.textContent = "";
});
playerVideo.addEventListener("pause", () => {
  playerPlay.textContent = "Воспроизвести";
});
playerVideo.addEventListener("loadstart", () => {
  if (!playerVideo.src) return;
  playerMessage.textContent = "Загрузка видео…";
});
playerVideo.addEventListener("waiting", () => {
  if (!playerVideo.src) return;
  playerMessage.textContent = "Видео загружается…";
});
playerVideo.addEventListener("canplay", () => {
  if (!playerVideo.src) return;
  if (playerVideo.paused) playerMessage.textContent = "Нажмите «Воспроизвести», чтобы начать просмотр.";
});
playerVideo.addEventListener("timeupdate", updatePlayerTime);
playerVideo.addEventListener("loadedmetadata", updatePlayerTime);
playerVideo.addEventListener("ended", () => {
  playerPlay.textContent = "Воспроизвести снова";
});
playerVideo.addEventListener("error", () => {
  playerMessage.textContent = "Видео недоступно или Cloudinary не разрешает его воспроизведение в этом браузере.";
  playerVideo.pause();
});
playerSeek.addEventListener("input", () => {
  if (!playerVideo.duration) return;
  playerVideo.currentTime = (Number(playerSeek.value) / 100) * playerVideo.duration;
});
playerVolume.addEventListener("input", () => {
  playerVideo.volume = Number(playerVolume.value);
});
playerFullscreen.addEventListener("click", () => {
  const stage = document.querySelector(".player-stage");
  if (document.fullscreenElement) {
    document.exitFullscreen?.();
  } else {
    stage.requestFullscreen?.();
  }
});
document.addEventListener("fullscreenchange", () => {
  playerFullscreen.textContent = document.fullscreenElement ? "Выйти из полного экрана" : "Полный экран";
});

movieDetailsWatch.addEventListener("click", () => {
  if (!selectedMovie) return;
  if (selectedMovie.source === "entry" && getVideoSource(selectedMovie, "film")) openPlayer(selectedMovie, "film");
  else openMovieExternal(selectedMovie, "film");
});
movieDetailsTrailer.addEventListener("click", () => {
  if (!selectedMovie) return;
  if (selectedMovie.source === "entry" && getVideoSource(selectedMovie, "trailer")) openPlayer(selectedMovie, "trailer");
  else openMovieExternal(selectedMovie, "trailer");
});
movieDetailsFavorite.addEventListener("click", () => {
  if (selectedMovie) toggleFavorite(selectedMovie);
});
movieDetailsEdit.addEventListener("click", () => {
  if (selectedMovie?.source !== "entry") return;
  const entry = entries.find((item) => item.id === selectedMovie.id);
  closeMovieDetails();
  if (entry) openForm(entry);
});
closeMovieDetailsButton.addEventListener("click", closeMovieDetails);
movieDetailsDialog.addEventListener("click", (event) => {
  if (event.target === movieDetailsDialog) closeMovieDetails();
});
movieDetailsDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeMovieDetails();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeForm();
});

dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeForm();
});

deleteDialog.addEventListener("click", (event) => {
  if (event.target === deleteDialog) closeDeleteDialog();
});

deleteDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeDeleteDialog();
});

playerDialog.addEventListener("click", (event) => {
  if (event.target === playerDialog) closePlayer();
});

playerDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePlayer();
});

renderHero();
updateHeaderAppearance();
renderTopMovies();
enableTopMoviesDragging();
updateTopMovieArrows();
renderEntries();
renderFavorites();
