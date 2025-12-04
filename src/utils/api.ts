// Базовые URL API
const DOG_API_URL = 'https://dog.ceo/api'
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5'
const EXCHANGE_API_URL = 'https://api.exchangerate.host'

// API ключ для погоды
const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || ''

// Список пород собак
const DOG_BREEDS = [
  'shiba',
  'retriever',
  'husky',
  'poodle',
  'beagle',
  'boxer',
  'bulldog',
  'chihuahua'
] as const

// Функции для работы с API собак
export const fetchDogImage = async (breed?: string): Promise<string> => {
  try {
    let url: string
    
    if (breed && DOG_BREEDS.includes(breed.toLowerCase() as typeof DOG_BREEDS[number])) {
      url = `${DOG_API_URL}/breed/${breed}/images/random`
    } else {
      url = `${DOG_API_URL}/breeds/image/random`
    }
    
    console.log('Fetching dog from:', url) // Отладка
    
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json'
      }
    })
    
    console.log('Dog API response status:', response.status) // Отладка
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('Dog API data:', data) // Отладка
    
    if (data.status !== 'success') {
      throw new Error('API returned error status')
    }
    
    return data.message
  } catch (error: any) {
    console.error('Error fetching dog image:', error)
    throw new Error(`Не удалось загрузить изображение: ${error.message || 'Неизвестная ошибка'}`)
  }
}

export const getRandomBreed = (): string => {
  return DOG_BREEDS[Math.floor(Math.random() * DOG_BREEDS.length)]
}

// Функции для работы с API погоды
export const fetchWeather = async (city: string): Promise<any> => {
  try {
    if (!WEATHER_API_KEY) {
      throw new Error('Weather API key is not configured. Добавьте VITE_WEATHER_API_KEY в .env файл')
    }
    
    const url = `${WEATHER_API_URL}/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric&lang=ru`
    console.log('Fetching weather from:', url) // Отладка
    
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('Error fetching weather:', error)
    throw error
  }
}

// Функции для работы с API валют
export const convertCurrency = async (
  amount: number,
  from: string,
  to: string
): Promise<any> => {
  try {
    const url = `${EXCHANGE_API_URL}/convert?from=${from}&to=${to}&amount=${amount}`
    console.log('Fetching currency from:', url) // Отладка
    
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json'
      }
    })
    
    console.log('Currency API response status:', response.status) // Отладка
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('Currency API data:', data) // Отладка
    
    return data
  } catch (error: any) {
    console.error('Error converting currency:', error)
    throw new Error(`Ошибка конвертации: ${error.message || 'Неизвестная ошибка'}`)
  }
}

export const getCurrencies = () => {
  return ['USD', 'EUR', 'RUB', 'GBP', 'JPY', 'CNY', 'CAD', 'AUD']
}

// Альтернативный API для собак (если основной не работает)
export const fetchDogImageAlternative = async (): Promise<string> => {
  try {
    const response = await fetch('https://random.dog/woof.json')
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    return data.url
  } catch (error) {
    console.error('Error fetching alternative dog image:', error)
    throw error
  }
}