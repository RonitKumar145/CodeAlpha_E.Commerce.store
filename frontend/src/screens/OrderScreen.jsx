import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Card, Button } from 'react-bootstrap';
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Message from '../components/Message';
import Loader from '../components/Loader';
import AnimatePage from '../components/AnimatePage';
import {
  useDeliverOrderMutation,
  useGetOrderDetailsQuery,
  useGetPaypalClientIdQuery,
  usePayOrderMutation,
} from '../slices/ordersApiSlice';

const OrderScreen = () => {
  const { id: orderId } = useParams();

  const {
    data: order,
    refetch,
    isLoading,
    error,
  } = useGetOrderDetailsQuery(orderId);

  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();

  const [deliverOrder, { isLoading: loadingDeliver }] =
    useDeliverOrderMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const [{ isPending }, paypalDispatch] = usePayPalScriptReducer();

  const {
    data: paypal,
    isLoading: loadingPayPal,
    error: errorPayPal,
  } = useGetPaypalClientIdQuery();

  useEffect(() => {
    if (!errorPayPal && !loadingPayPal && paypal.clientId) {
      const loadPaypalScript = async () => {
        paypalDispatch({
          type: 'resetOptions',
          value: {
            'client-id': paypal.clientId,
            currency: 'USD',
          },
        });
        paypalDispatch({ type: 'setLoadingStatus', value: 'pending' });
      };
      if (order && !order.isPaid) {
        if (!window.paypal) {
          loadPaypalScript();
        }
      }
    }
  }, [errorPayPal, loadingPayPal, order, paypal, paypalDispatch]);

  function onApprove(data, actions) {
    return actions.order.capture().then(async function (details) {
      try {
        await payOrder({ orderId, details });
        refetch();
        toast.success('Order is paid');
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    });
  }

  function onError(err) {
    toast.error(err.message);
  }

  function createOrder(data, actions) {
    return actions.order
      .create({
        purchase_units: [
          {
            amount: { value: order.totalPrice },
          },
        ],
      })
      .then((orderID) => {
        return orderID;
      });
  }

  const deliverHandler = async () => {
    await deliverOrder(orderId);
    refetch();
  };

  return isLoading ? (
    <Loader />
  ) : error ? (
    <Message variant='danger'>{error?.data?.message || error.error}</Message>
  ) : (
    <AnimatePage>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '2rem' }}>
        Order ID: <span style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>{order._id}</span>
      </h1>
      <Row>
        <Col md={8}>
          <ListGroup variant='flush' style={{ borderTop: '1px solid var(--border-color)' }}>
            <ListGroup.Item className='py-4 border-bottom'>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>Shipping</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }} className='mb-2'>
                <strong style={{ color: 'var(--text-primary)' }}>Name: </strong> {order.user.name}
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }} className='mb-2'>
                <strong style={{ color: 'var(--text-primary)' }}>Email: </strong>{' '}
                <a href={`mailto:${order.user.email}`} style={{ textDecoration: 'underline' }}>{order.user.email}</a>
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }} className='mb-3'>
                <strong style={{ color: 'var(--text-primary)' }}>Address: </strong>
                {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                {order.shippingAddress.postalCode},{' '}
                {order.shippingAddress.country}
              </p>
              {order.isDelivered ? (
                <Message variant='success'>
                  Delivered on {order.deliveredAt.substring(0, 10)}
                </Message>
              ) : (
                <Message variant='danger'>Not Delivered</Message>
              )}
            </ListGroup.Item>

            <ListGroup.Item className='py-4 border-bottom'>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>Payment Method</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }} className='mb-3'>
                <strong style={{ color: 'var(--text-primary)' }}>Method: </strong>
                {order.paymentMethod}
              </p>
              {order.isPaid ? (
                <Message variant='success'>Paid on {order.paidAt.substring(0, 10)}</Message>
              ) : (
                <Message variant='danger'>Not Paid</Message>
              )}
            </ListGroup.Item>

            <ListGroup.Item className='py-4 border-0'>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.25rem' }}>Order Items</h2>
              {order.orderItems.length === 0 ? (
                <Message>Order is empty</Message>
              ) : (
                <ListGroup variant='flush' style={{ borderTop: '1px solid var(--border-color)' }}>
                  {order.orderItems.map((item, index) => (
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
                          {item.qty} x ${item.price} = ${(item.qty * item.price).toFixed(2)}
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
                  <Col style={{ fontWeight: 600, textAlign: 'right' }}>${order.itemsPrice.toFixed(2)}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item className='p-4 border-bottom'>
                <Row className='align-items-center' style={{ fontSize: '0.9rem' }}>
                  <Col style={{ color: 'var(--text-secondary)' }}>Shipping</Col>
                  <Col style={{ fontWeight: 600, textAlign: 'right' }}>${order.shippingPrice.toFixed(2)}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item className='p-4 border-bottom'>
                <Row className='align-items-center' style={{ fontSize: '0.9rem' }}>
                  <Col style={{ color: 'var(--text-secondary)' }}>Tax</Col>
                  <Col style={{ fontWeight: 600, textAlign: 'right' }}>${order.taxPrice.toFixed(2)}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item className='p-4 border-bottom'>
                <Row className='align-items-center'>
                  <Col style={{ fontSize: '1rem', fontWeight: 700 }}>Total</Col>
                  <Col style={{ fontSize: '1.25rem', fontWeight: 700, textAlign: 'right' }}>${order.totalPrice.toFixed(2)}</Col>
                </Row>
              </ListGroup.Item>
              {!order.isPaid && (
                <ListGroup.Item className='p-4 border-bottom'>
                  {loadingPay && <Loader />}

                  {isPending ? (
                    <Loader />
                  ) : (
                    <div>
                      <PayPalButtons
                        createOrder={createOrder}
                        onApprove={onApprove}
                        onError={onError}
                      />
                    </div>
                  )}
                </ListGroup.Item>
              )}

              {loadingDeliver && <Loader />}

              {userInfo &&
                userInfo.isAdmin &&
                order.isPaid &&
                !order.isDelivered && (
                  <ListGroup.Item className='p-4 border-0'>
                    <Button
                      type='button'
                      variant='dark'
                      className='w-100 py-2'
                      onClick={deliverHandler}
                    >
                      Mark As Delivered
                    </Button>
                  </ListGroup.Item>
                )}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </AnimatePage>
  );
};

export default OrderScreen;
