'use server'

import { Note } from '@/models/Note'
import { revalidatePath } from 'next/cache'

// create note
export const createNote = async (formData) => {
  const { title, body, subject } = Object.fromEntries(formData)

  const data = {
    title,
    subject,
    body,
  }

  const newNote = await Note.create(data)

  if (newNote) {
    revalidatePath('/')
  }
}

// listing all notes
export const getNotes = async () => {
  const notes = await Note.find({})

  return { notes }
}

// delete
export const deleteNote = async (formData) => {
  const id = formData.get('id')

  const deletedNote = await Note.findByIdAndDelete(id)

  if (deletedNote) {
    revalidatePath('/')
  }
}
