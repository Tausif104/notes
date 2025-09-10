import CreateNoteForm from '@/components/create-note'
import NoteList from '@/components/note-list'

const HomePage = () => {
  return (
    <>
      <div className='max-w-[600px] mx-auto mt-5'>
        <h1 className='mb-2'>Notes</h1>
        <CreateNoteForm />

        <div className='mt-5'>
          <NoteList />
        </div>
      </div>
    </>
  )
}

export default HomePage
