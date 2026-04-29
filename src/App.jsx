import MyNav from './components/MyNav'
import Welcome from './components/Welcome'
import MyFooter from './components/MyFooter'
import BookList from './components/BookList'
import fantasy from './data/books/fantasy.json'

function App() {
  return (
    <div className="bg-success-subtle min-vh-100">

      <MyNav />
      <Welcome />
      <BookList books={fantasy} />
      <MyFooter />
    </div>
  )
}

export default App