import { Component } from 'react'
import { Card, Badge } from 'react-bootstrap'

class SingleBook extends Component {
  state = {
    selected: false,
  }

  render() {
    return (
      <Card
        onClick={() => this.setState({ selected: !this.state.selected })}
        className={
          this.state.selected
            ? 'h-100 border border-3 border-danger shadow rounded-4 overflow-hidden'
            : 'h-100 border-0 shadow-sm rounded-4 overflow-hidden'
        }
        style={{ cursor: 'pointer' }}
      >
        <Card.Img
          variant="top"
          src={this.props.book.img}
          alt={this.props.book.title}
          style={{ height: '350px', objectFit: 'cover' }}
        />

        <Card.Body className="d-flex flex-column">
          <Badge bg="success" className="mb-2 align-self-start">
            Book
          </Badge>

          <Card.Title className="fs-6">
            {this.props.book.title}
          </Card.Title>
        </Card.Body>
      </Card>
    )
  }
}

export default SingleBook