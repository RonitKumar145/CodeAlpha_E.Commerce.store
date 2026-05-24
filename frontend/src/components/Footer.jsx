import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ borderTop: '1px solid var(--border-color)', marginTop: 'auto', padding: '1.5rem 0', backgroundColor: '#ffffff' }}>
      <Container>
        <Row>
          <Col className='text-center'>
            <p style={{ margin: 0, fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              ProShop &copy; {currentYear}. Handcrafted with premium care.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

