import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Row,
  Col,
  ListGroup,
  Image,
  Form,
  Button,
  Card,
} from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import Message from '../components/Message';
import AnimatePage from '../components/AnimatePage';
import { addToCart, removeFromCart } from '../slices/cartSlice';

const CartScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping');
  };

  return (
    <AnimatePage>
      <Row>
        <Col md={8}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
            Shopping Cart
          </h1>
          {cartItems.length === 0 ? (
            <Message>
              Your cart is empty. <Link to='/' style={{ textDecoration: 'underline', fontWeight: 550 }}>Go Back</Link>
            </Message>
          ) : (
            <ListGroup variant='flush' style={{ borderTop: '1px solid var(--border-color)' }}>
              {cartItems.map((item) => (
                <ListGroup.Item key={item._id} className='py-3 border-bottom' style={{ borderColor: 'var(--border-color) !important' }}>
                  <Row className='align-items-center'>
                    <Col md={2}>
                      <Image 
                        src={item.image} 
                        alt={item.name} 
                        fluid 
                        style={{ 
                          borderRadius: '8px', 
                          border: '1px solid var(--border-color)', 
                          padding: '0.25rem',
                          backgroundColor: '#ffffff'
                        }} 
                      />
                    </Col>
                    <Col md={3}>
                      <Link to={`/product/${item._id}`} style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                        {item.name}
                      </Link>
                    </Col>
                    <Col md={2} style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                      ${item.price}
                    </Col>
                    <Col md={2}>
                      <Form.Control
                        as='select'
                        value={item.qty}
                        onChange={(e) =>
                          addToCartHandler(item, Number(e.target.value))
                        }
                        className='form-select'
                      >
                        {[...Array(item.countInStock).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            {x + 1}
                          </option>
                        ))}
                      </Form.Control>
                    </Col>
                    <Col md={2}>
                      <Button
                        type='button'
                        variant='light'
                        onClick={() => removeFromCartHandler(item._id)}
                        style={{ display: 'inline-flex', padding: '0.5rem', borderRadius: '6px' }}
                      >
                        <FaTrash size={12} style={{ color: 'var(--text-secondary)' }} />
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Col>
        <Col md={4}>
          <Card style={{ border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
            <ListGroup variant='flush'>
              <ListGroup.Item className='p-4'>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                  Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items
                </h2>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '0.5rem' }}>
                  $
                  {cartItems
                    .reduce((acc, item) => acc + item.qty * item.price, 0)
                    .toFixed(2)}
                </div>
              </ListGroup.Item>
              <ListGroup.Item className='p-4 border-0 pt-0'>
                <Button
                  type='button'
                  className='w-100'
                  variant='dark'
                  disabled={cartItems.length === 0}
                  onClick={checkoutHandler}
                >
                  Proceed To Checkout
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </AnimatePage>
  );
};

export default CartScreen;
