'use client'

import { useState } from 'react'
import contentData from '@/data/content.json'

export default function IscrizionePage() {
  const { iscrizione } = contentData
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    email: '',
    telefono: '',
    note: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Qui puoi aggiungere la logica per inviare i dati
    console.log('Dati inviati:', formData)
    alert('Iscrizione inviata con successo!')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">{iscrizione.title}</h1>
      <p className="text-center text-gray-600 mb-12">{iscrizione.description}</p>
      
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
              {iscrizione.formFields.nome.label}
              {iscrizione.formFields.nome.required && <span className="text-red-500"> *</span>}
            </label>
            <input
              type={iscrizione.formFields.nome.type}
              id="nome"
              name="nome"
              required={iscrizione.formFields.nome.required}
              value={formData.nome}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="cognome" className="block text-sm font-medium text-gray-700 mb-2">
              {iscrizione.formFields.cognome.label}
              {iscrizione.formFields.cognome.required && <span className="text-red-500"> *</span>}
            </label>
            <input
              type={iscrizione.formFields.cognome.type}
              id="cognome"
              name="cognome"
              required={iscrizione.formFields.cognome.required}
              value={formData.cognome}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              {iscrizione.formFields.email.label}
              {iscrizione.formFields.email.required && <span className="text-red-500"> *</span>}
            </label>
            <input
              type={iscrizione.formFields.email.type}
              id="email"
              name="email"
              required={iscrizione.formFields.email.required}
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
              {iscrizione.formFields.telefono.label}
              {iscrizione.formFields.telefono.required && <span className="text-red-500"> *</span>}
            </label>
            <input
              type={iscrizione.formFields.telefono.type}
              id="telefono"
              name="telefono"
              required={iscrizione.formFields.telefono.required}
              value={formData.telefono}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">
              {iscrizione.formFields.note.label}
              {iscrizione.formFields.note.required && <span className="text-red-500"> *</span>}
            </label>
            <textarea
              id="note"
              name="note"
              required={iscrizione.formFields.note.required}
              value={formData.note}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold"
          >
            Invia Iscrizione
          </button>
        </form>
      </div>
    </div>
  )
}

