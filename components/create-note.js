import { createNote } from '@/actions/note'

const CreateNoteForm = () => {
  return (
    <form action={createNote} className='flex flex-col gap-4'>
      <input
        type='text'
        placeholder='Title'
        className='border p-2'
        name='title'
      />
      <input
        type='test'
        placeholder='Subject'
        name='subject'
        className='border p-2'
      />
      <textarea
        id=''
        placeholder='Message'
        className='border p-2'
        name='body'
      ></textarea>
      <input
        type='submit'
        className='bg-blue-600 text-white px-4 py-2 rounded cursor-pointer'
      />
    </form>
  )
}

export default CreateNoteForm
