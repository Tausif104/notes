import { deleteNote } from '@/actions/note'

const NoteItem = ({ note }) => {
  return (
    <div className='bg-blue-100 rounded p-5 flex flex-col gap-2'>
      <h3 className='font-bold text-2xl'>{note.title}</h3>
      <p className='underline'>{note.subject}</p>
      <p>{note.body}</p>
      <form action={deleteNote}>
        <input type='hidden' name='id' value={note.id} />
        <button className='text-white bg-red-500 p-3 cursor-pointer rounded'>
          Delete
        </button>
      </form>
    </div>
  )
}

export default NoteItem
