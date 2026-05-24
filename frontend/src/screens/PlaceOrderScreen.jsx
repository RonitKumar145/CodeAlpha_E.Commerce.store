import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Button, Row, Col, ListGroup, Image, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Message from '../components/Message';
import CheckoutSteps from '../components/CheckoutSteps';
import Loader from '../components/Loader';
import AnimatePage from '../components/AnimatePage';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';

const PlaceOrderScreen = () => {
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);

  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    } else if (!cart.paymentMethod) {
      navigate('/payment');
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const dispatch = useDispatch();
  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap();
      dispatch(clearCartItems());
      navigate(`/order/${res._id}`);
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <AnimatePage>
      <CheckoutSteps step1 step2 step3 step4 />
      <Row className='mt-2'>
        <Col md={8}>
          <ListGroup variant='flush' style={{ borderTop: '1px solid var(--border-color)' }}>
            <ListGroup.Item className='py-4 border-bottom'>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>Shipping</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Address: </strong>
                {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
                {cart.shippingAddress.postalCode},{' '}
                {cart.shippingAddress.country}
              </p>
            </ListGroup.Item>

            <ListGroup.Item className='py-4 border-bottom'>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>Payment Method</h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Method: </strong>
                {cart.paymentMethod}
              </p>
            </ListGroup.Item>

            <ListGroup.Item className='py-4 border-0'>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.25rem' }}>Order Items</h2>
              {cart.cartItems.length === 0 ? (
                <Message>Your cart is empty</Message>
              ) : (
                <ListGroup variant='flush' style={{ borderTop: '1px solid var(--border-color)' }}>
                  {cart.cartItems.map((item, index) => (
                    <ListGroup.Item key={index} className='py-3 border-bottom'>
                      <Row className='align-items-center'>
                        <Col md={1}>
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
                        <Col>
                          <Link to={`/product/${item.product}`} style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                            {item.name}
                          </Link>
                        </Col>
                        <Col md={4} style={{ fontSize: '0.9rem', fontWeight: 500, textAlign: 'right' }}>
                          {item.qty} x ${item.price} = ${((item.qty * (item.price * 100)) / 100).toFixed(2)}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>
          </ListGroup>
        </Col>
        <Col md={4}>
          <Card style={{ border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }} className='shadow-sm'>
            <ListGroup variant='flush'>
              <ListGroup.Item className='p-4 border-bottom'>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>Order Summary</h2>
              </ListGroup.Item>
              <ListGroup.Item className='p-4 border-bottom'>
                <Row className='align-items-center' style={{ fontSize: '0.9rem' }}>
                  <Col style={{ color: 'var(--text-secondary)' }}>Items</Col>
                  <Col style={{ fontWeight: 600, textAlign: 'right' }}>${cart.itemsPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item className='p-4 border-bottom'>
                <Row className='align-items-center' style={{ fontSize: '0.9rem' }}>
                  <Col style={{ color: 'var(--text-secondary)' }}>Shipping</Col>
                  <Col style={{ fontWeight: 600, textAlign: 'right' }}>${cart.shippingPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item className='p-4 border-bottom'>
                <Row className='align-items-center' style={{ fontSize: '0.9rem' }}>
                  <Col style={{ color: 'var(--text-secondary)' }}>Tax</Col>
                  <Col style={{ fontWeight: 600, textAlign: 'right' }}>${cart.taxPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item className='p-4 border-bottom'>
                <Row className='align-items-center'>
                  <Col style={{ fontSize: '1rem', fontWeight: 700 }}>Total</Col>
                  <Col style={{ fontSize: '1.25rem', fontWeight: 700, textAlign: 'right' }}>${cart.totalPrice}</Col>
                </Row>
              </ListGroup.Item>
              {error && (
                <ListGroup.Item className='p-4 border-bottom'>
                  <Message variant='danger'>{error?.data?.message || error.error}</Message>
                </ListGroup.Item>
              )}
              <ListGroup.Item className='p-4 border-0'>
                <Button
                  type='button'
                  className='w-100 py-2'
                  variant='dark'
                  disabled={cart.cartItems.length === 0}
                  onClick={placeOrderHandler}
                >
                  Place Order
                </Button>
                {isLoading && <Loader />}
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </AnimatePage>
  );
};

export default PlaceOrderScreen;
