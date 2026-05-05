import { Component } from 'react'

const myToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWY5ZWRlYjU0YTMxNTAwMTU1OGIxYjkiLCJpYXQiOjE3Nzc5ODcwNTEsImV4cCI6MTc3OTE5NjY1MX0.DloUDzpsu5VftNR2XGGFUi8hHpyMWcR32AUwe85C7A4'

class CommentArea extends Component {
  state = {
    comments: [],
  }
  componentDidUpdate(prevProps) {
  if (prevProps.asin !== this.props.asin) {
    this.fetchComments()
  }
}
  fetchComments = () => {
  fetch(
    'https://striveschool-api.herokuapp.com/api/comments/' + this.props.asin,
    {
      headers: {
        Authorization: 'Bearer ' + myToken,
      },
    }
  )
    .then((response) => {
      if (response.ok) {
        return response.json()
      } else {
        throw new Error('Errore nel recupero commenti')
      }
    })
    .then((comments) => {
      this.setState({ comments: comments })
    })
    .catch((error) => {
      console.log(error)
    })
}
 render() {
    return (
      <div className="p-3 border rounded">
        {this.props.asin ? (
          <div>
            <h5>Commenti</h5>
            <p>Libro selezionato: {this.props.asin}</p>

    {this.state.comments.length > 0 ? (
            this.state.comments.map((comment) => (
            <div key={comment._id} className="border-bottom py-2">
            <p className="mb-1">{comment.comment}</p>
           <small>Voto: {comment.rate}/5</small>
          </div>
  ))
) : (
  <p>Nessun commento per questo libro</p>
)}
          </div>
        ) : (
          <p>Nessun libro selezionato</p>
        )}
      </div>
    )
  }
}

export default CommentArea