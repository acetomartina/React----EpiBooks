import { Container, Nav, Navbar } from 'react-bootstrap'

function MyNav() {
  return (
    <Navbar expand="lg" className="bg-success-subtle border-bottom py-3">
      <Container>
        <Navbar.Brand
          href="#"
          className="brand text-success-emphasis fw-bold fs-2"
        >
          EpiBooks
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-links" />

        <Navbar.Collapse id="navbar-links">
          <Nav className="ms-auto gap-3">
            <Nav.Link href="#" className="text-success-emphasis">
              Home
            </Nav.Link>
            <Nav.Link href="#" className="text-success-emphasis">
              About
            </Nav.Link>
            <Nav.Link href="#" className="text-success-emphasis">
              Browse
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNav