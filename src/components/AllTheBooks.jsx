import { Card, Col, Container, Row } from 'react-bootstrap'
import fantasy from '../data/books/fantasy.json'

function AllTheBooks() {
  return (
    <Container className="my-4">
      <Row className="g-4">
        {fantasy.map((book) => (
          <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={book.img}
                alt={book.title}
                style={{ height: '350px', objectFit: 'cover' }}
              />
              <Card.Body>
                <Card.Title>{book.title}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default AllTheBooks