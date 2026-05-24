import { useState, useEffect } from 'react';
import { Form, Button, Col, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import FormContainer from '../components/FormContainer';
import CheckoutSteps from '../components/CheckoutSteps';
import AnimatePage from '../components/AnimatePage';
import { savePaymentMethod } from '../slices/cartSlice';

const PaymentScreen = () => {
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping');
    }
  }, [navigate, shippingAddress]);

  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <AnimatePage>
      <FormContainer>
        <CheckoutSteps step1 step2 step3 />
        <Card style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '2rem', backgroundColor: '#ffffff' }} className='shadow-sm'>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.5rem', textAlign: 'center' }}>
            Payment Method
          </h1>
          <Form onSubmit={submitHandler}>
            <Form.Group className='mb-4'>
              <Form.Label as='legend' style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Select Method</Form.Label>
              <Col>
                <div style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  padding: '1rem',
                  backgroundColor: '#fcfcfd',
                  display: 'flex',
                  alignItems: 'center',
                  marginTop: '0.5rem'
                }}>
                  <Form.Check
                    type='radio'
                    label='PayPal or Credit Card'
                    id='PayPal'
                    name='paymentMethod'
                    value='PayPal'
                    checked={paymentMethod === 'PayPal'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ fontSize: '0.9rem', fontWeight: 500 }}
                  />
                </div>
              </Col>
            </Form.Group>

            <Button type='submit' variant='dark' className='w-100 py-2'>
              Continue
            </Button>
          </Form>
        </Card>
      </FormContainer>
    </AnimatePage>
  );
};

export default PaymentScreen;
