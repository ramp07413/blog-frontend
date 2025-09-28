import { useState, useEffect } from 'react'
import { letterAPI, cardAPI } from '../services/api'

// Custom hook for managing letters
export const useLetters = () => {
  const [letters, setLetters] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchLetters = async () => {
    try {
      setLoading(true)
      const response = await letterAPI.getAll()
      setLetters(response.data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const createLetter = async (letterData) => {
    try {
      setLoading(true)
      const response = await letterAPI.create(letterData)
      setLetters(prev => [...prev, response.data])
      setError(null)
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const updateLetter = async (id, letterData) => {
    try {
      setLoading(true)
      const response = await letterAPI.update(id, letterData)
      setLetters(prev => prev.map(letter => 
        letter._id === id ? response.data : letter
      ))
      setError(null)
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const deleteLetter = async (id) => {
    try {
      setLoading(true)
      await letterAPI.delete(id)
      setLetters(prev => prev.filter(letter => letter._id !== id))
      setError(null)
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLetters()
  }, [])

  return {
    letters,
    loading,
    error,
    fetchLetters,
    createLetter,
    updateLetter,
    deleteLetter
  }
}

// Custom hook for managing cards
export const useCards = () => {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchCards = async () => {
    try {
      setLoading(true)
      const response = await cardAPI.getAll()
      setCards(response.data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const createCard = async (cardData) => {
    try {
      setLoading(true)
      const response = await cardAPI.create(cardData)
      setCards(prev => [...prev, response.data])
      setError(null)
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const updateCard = async (id, cardData) => {
    try {
      setLoading(true)
      const response = await cardAPI.update(id, cardData)
      setCards(prev => prev.map(card => 
        card._id === id ? response.data : card
      ))
      setError(null)
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const deleteCard = async (id) => {
    try {
      setLoading(true)
      await cardAPI.delete(id)
      setCards(prev => prev.filter(card => card._id !== id))
      setError(null)
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCards()
  }, [])

  return {
    cards,
    loading,
    error,
    fetchCards,
    createCard,
    updateCard,
    deleteCard
  }
}
