import { Col, Container, Row } from 'react-bootstrap'
import SingleBook from './SingleBook'
import CommentArea from './CommentArea'
import { useState } from 'react'

function BookList({ books }) {
 const [search, setSearch] = useState('')
 const [selectedBook, setSelectedBook] = useState(null)
  return (
    <Container className="my-5 px-4">
    <input
  id="searchInput"  
  type="text"
  placeholder="Cerca un libro..."
  className="form-control form-control-lg border-0 shadow-sm mb-3"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
<Row>
  <Col md={8}>
      <Row className="g-4">
    {books
  .filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )
  .map((book) => (
    <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
      <SingleBook book={book} 
      selectedBook={selectedBook}
      setSelectedBook={setSelectedBook}/>
    </Col>
  ))}
      </Row>
      </Col>

      <Col md={4}>
    <CommentArea asin={selectedBook} />
      </Col>

    </Row>
    </Container>
  )
}

export default BookList