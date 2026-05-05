import { useState } from 'react'
import { Button, Form } from 'react-bootstrap'

function AddComment({ asin }) {
  const [formData, setFormData] = useState({
    comment: '',
    rate: '1',
  })

  return (
    <Form
    onSubmit={(e) => {
    e.preventDefault()
    console.log(formData)
  }}
    >
      <Form.Group className="mb-3">
        <Form.Label>Commento</Form.Label>
        <Form.Control
        type="text"
        placeholder="Scrivi un commento..."
        value={formData.comment}
        onChange={(e) =>
        setFormData({
        ...formData,
        comment: e.target.value,
    })
  }
/>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Voto</Form.Label>
        <Form.Select
          value={formData.rate}
          onChange={(e) =>
         setFormData({
         ...formData,
         rate: e.target.value,
    })
  }
>
  <option value="1">1</option>
  <option value="2">2</option>
  <option value="3">3</option>
  <option value="4">4</option>
  <option value="5">5</option>
</Form.Select>
        
        
      </Form.Group>

      <Button variant="success" type="submit">
        Invia
      </Button>
    </Form>
  )
}

export default AddComment