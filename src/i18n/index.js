import { createI18n } from 'vue-i18n'

const messages = {
  ru: {
    app: {
      title: 'Моя библиотека',
      home: 'Главная',
      favorites: 'Избранное'
    },
    book: {
      details: 'Подробнее',
      readOn: 'Читать на ЛитРес',
      back: '← Назад',
      year: 'Год издания',
      pages: 'Страниц',
      noFavorites: 'Нет избранных книг',
      toHome: '← На главную'
    },
    search: 'Поиск книг',
    sort: 'Сортировка',
    sortOptions: {
      title: 'По названию',
      year: 'По году',
      author: 'По автору'
    }
  },
  en: {
    app: {
      title: 'My Library',
      home: 'Home',
      favorites: 'Favorites'
    },
    book: {
      details: 'Details',
      readOn: 'Read on LitRes',
      back: '← Back',
      year: 'Year',
      pages: 'Pages',
      noFavorites: 'No favorite books',
      toHome: '← To home'
    },
    search: 'Search books',
    sort: 'Sort by',
    sortOptions: {
      title: 'By title',
      year: 'By year',
      author: 'By author'
    }
  }
}

export default createI18n({
  locale: 'ru',
  fallbackLocale: 'en',
  messages
})