import { getNotes } from '@/actions/note'
import NoteItem from './note-item'

const NoteList = async () => {
  const { notes } = await getNotes()

  return (
    <>
      <div className='flex flex-col gap-4'>
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} />
        ))}
      </div>
    </>
  )
}

export default NoteList
