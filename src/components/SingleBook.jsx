import { Card, Badge } from 'react-bootstrap'


function SingleBook({ book, selectedBook, setSelectedBook }) {
  return (
    <Card
      onClick={() => setSelectedBook(book.asin)}
      className={
        selectedBook === book.asin
          ? 'h-100 border border-3 border-danger shadow rounded-4 overflow-hidden'
          : 'h-100 border-0 shadow-sm rounded-4 overflow-hidden'
      }
      style={{ cursor: 'pointer' }}
    >
      <Card.Img
        variant="top"
        src={book.img}
        alt={book.title}
        style={{ height: '350px', objectFit: 'cover' }}
      />

      <Card.Body className="d-flex flex-column">
        <Badge bg="success" className="mb-2 align-self-start">
          Book
        </Badge>

        <Card.Title className="fs-6">{book.title}</Card.Title>
      </Card.Body>
    </Card>
  )
}

export default SingleBook