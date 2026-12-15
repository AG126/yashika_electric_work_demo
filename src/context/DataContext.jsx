import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { ENQUIRIES, ADMIN_PROJECTS, WORKERS, PAYMENTS, GALLERY } from '../data/content.js'

// Gallery photos are kept in localStorage (demo). Everything else is in memory.
const GALLERY_KEY = 'yew_gallery_v1'
function loadGallery() {
  try {
    const saved = JSON.parse(localStorage.getItem(GALLERY_KEY) || 'null')
    return Array.isArray(saved) ? saved : GALLERY
  } catch {
    return GALLERY
  }
}

// In-memory store. Later replace the useState calls with API / database calls.
const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [enquiries, setEnquiries] = useState(ENQUIRIES)
  const [projects, setProjects] = useState(ADMIN_PROJECTS)
  const [workers, setWorkers] = useState(WORKERS)
  const [payments] = useState(PAYMENTS)
  const [gallery, setGallery] = useState(loadGallery)
  const [galleryError, setGalleryError] = useState(false)
  const galleryDirty = useRef(false)

  useEffect(() => {
    if (!galleryDirty.current) return
    try {
      localStorage.setItem(GALLERY_KEY, JSON.stringify(gallery))
      setGalleryError(false)
    } catch {
      setGalleryError(true) // browser storage is full
    }
  }, [gallery])

  const addEnquiry = useCallback((e) => {
    setEnquiries((list) => [
      { id: Date.now(), date: new Date().toISOString().slice(0, 10), status: 'New', ...e },
      ...list,
    ])
  }, [])

  const setEnquiryStatus = useCallback((id, status) => {
    setEnquiries((list) => list.map((e) => (e.id === id ? { ...e, status } : e)))
  }, [])

  const setProjectStatus = useCallback((id, status) => {
    setProjects((list) =>
      list.map((p) =>
        p.id === id ? { ...p, status, progress: status === 'Completed' ? 100 : status === 'Pending' ? 0 : p.progress || 10 } : p,
      ),
    )
  }, [])

  const toggleWorker = useCallback((id) => {
    setWorkers((list) => list.map((w) => (w.id === id ? { ...w, present: !w.present } : w)))
  }, [])

  const addGalleryImage = useCallback((item) => {
    galleryDirty.current = true
    setGallery((g) => [{ id: Date.now() + Math.random(), ...item }, ...g])
  }, [])
  const removeGalleryImage = useCallback((id) => {
    galleryDirty.current = true
    setGallery((g) => g.filter((x) => x.id !== id))
  }, [])

  const value = {
    enquiries, addEnquiry, setEnquiryStatus,
    projects, setProjectStatus,
    workers, toggleWorker,
    payments,
    gallery, addGalleryImage, removeGalleryImage, galleryError,
  }
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  return useContext(DataContext)
}
