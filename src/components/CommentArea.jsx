import { useEffect, useState } from 'react'

const myToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWY5ZWRlYjU0YTMxNTAwMTU1OGIxYjkiLCJpYXQiOjE3Nzc5ODgxNjYsImV4cCI6MTc3OTE5Nzc2Nn0.G6OPdXr6wooWeRvax97smW2WekDeuOWZbthlTOUitqg'

function CommentArea({ asin }) {
  const [comments, setComments] = useState([])

  const fetchComments = () => {
    fetch('https://striveschool-api.herokuapp.com/api/comments/' + asin, {
      headers: {
        Authorization: 'Bearer ' + myToken,
      },
    })
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error('Errore nel recupero commenti')
        }
      })
      .then((comments) => {
        setComments(comments)
      })
      .catch((error) => {
        console.log(error)
      })
  }

  useEffect(() => {
    if (asin) {
      fetchComments()
    }
  }, [asin])

  return (
    <div className="p-3 border rounded">
      {asin ? (
        <div>
          <h5>Commenti</h5>
          <p>Libro selezionato: {asin}</p>

          {comments.length > 0 ? (
            comments.map((comment) => (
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

export default CommentArea