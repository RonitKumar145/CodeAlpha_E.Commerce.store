import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Row,
  Col,
  Image,
  ListGroup,
  Card,
  Button,
  Form,
} from 'react-bootstrap';
import { toast } from 'react-toastify';
import {
  useGetProductDetailsQuery,
  useCreateReviewMutation,
} from '../slices/productsApiSlice';
import Rating from '../components/Rating';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Meta from '../components/Meta';
import AnimatePage from '../components/AnimatePage';
import { addToCart } from '../slices/cartSlice';

const ProductScreen = () => {
  const { id: productId } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate('/cart');
  };

  const {
    data: product,
    isLoading,
    refetch,
    error,
  } = useGetProductDetailsQuery(productId);

  const { userInfo } = useSelector((state) => state.auth);

  const [createReview, { isLoading: loadingProductReview }] =
    useCreateReviewMutation();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await createReview({
        productId,
        rating,
        comment,
      }).unwrap();
      refetch();
      toast.success('Review created successfully');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <AnimatePage>
      <Link className='btn btn-light my-3' to='/'>
        Go Back
      </Link>
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <>
          <Meta title={product.name} description={product.description} />
          <Row className='mt-2'>
            <Col md={6}>
              <Image 
                src={product.image} 
                alt={product.name} 
                fluid 
                style={{ 
                  borderRadius: '12px', 
                  border: '1px solid var(--border-color)', 
                  backgroundColor: '#ffffff',
                  padding: '1.5rem'
                }} 
              />
            </Col>
            <Col md={3}>
              <ListGroup variant='flush'>
                <ListGroup.Item className='pb-3 pt-0'>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
                    {product.name}
                  </h3>
                </ListGroup.Item>
                <ListGroup.Item className='py-3'>
                  <Rating
                    value={product.rating}
                    text={`${product.numReviews} reviews`}
                  />
                </ListGroup.Item>
                <ListGroup.Item className='py-3' style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                  Price: ${product.price}
                </ListGroup.Item>
                <ListGroup.Item className='py-3' style={{ fontSize: '0.875rem', lineHeight: '1.6' }}>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-secondary)' }}>Description:</div>
                  {product.description}
                </ListGroup.Item>
              </ListGroup>
            </Col>
            <Col md={3}>
              <Card style={{ border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
                <ListGroup variant='flush'>
                  <ListGroup.Item className='p-3'>
                    <Row className='align-items-center'>
                      <Col style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Price:</Col>
                      <Col style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                        ${product.price}
                      </Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item className='p-3'>
                    <Row className='align-items-center'>
                      <Col style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Status:</Col>
                      <Col style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                        {product.countInStock > 0 ? (
                          <span className='text-success'>In Stock</span>
                        ) : (
                          <span className='text-danger'>Out Of Stock</span>
                        )}
                      </Col>
                    </Row>
                  </ListGroup.Item>

                  {/* Qty Select */}
                  {product.countInStock > 0 && (
                    <ListGroup.Item className='p-3'>
                      <Row className='align-items-center'>
                        <Col style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Qty:</Col>
                        <Col>
                          <Form.Control
                            as='select'
                            value={qty}
                            onChange={(e) => setQty(Number(e.target.value))}
                            className='form-select'
                          >
                            {[...Array(product.countInStock).keys()].map(
                              (x) => (
                                <option key={x + 1} value={x + 1}>
                                  {x + 1}
                                </option>
                              )
                            )}
                          </Form.Control>
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  )}

                  <ListGroup.Item className='p-3'>
                    <Button
                      className='w-100'
                      type='button'
                      variant='dark'
                      disabled={product.countInStock === 0}
                      onClick={addToCartHandler}
                    >
                      Add To Cart
                    </Button>
                  </ListGroup.Item>
                </ListGroup>
              </Card>
            </Col>
          </Row>

          <hr style={{ borderTop: '1px solid var(--border-color)', margin: '3rem 0' }} />

          <Row className='review'>
            <Col md={6}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>Reviews</h2>
              {product.reviews.length === 0 && <Message>No Reviews</Message>}
              <ListGroup variant='flush'>
                {product.reviews.map((review) => (
                  <ListGroup.Item key={review._id} className='py-3'>
                    <div className='d-flex justify-content-between align-items-center mb-1'>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{review.name}</strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{review.createdAt.substring(0, 10)}</span>
                    </div>
                    <Rating value={review.rating} />
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.875rem' }}>{review.comment}</p>
                  </ListGroup.Item>
                ))}
                
                <ListGroup.Item className='pt-4 border-0'>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.25rem' }}>
                    Write a Customer Review
                  </h2>

                  {loadingProductReview && <Loader />}

                  {userInfo ? (
                    <Form onSubmit={submitHandler}>
                      <Form.Group className='mb-3' controlId='rating'>
                        <Form.Label>Rating</Form.Label>
                        <Form.Control
                          as='select'
                          required
                          value={rating}
                          onChange={(e) => setRating(e.target.value)}
                          className='form-select'
                        >
                          <option value=''>Select...</option>
                          <option value='1'>1 - Poor</option>
                          <option value='2'>2 - Fair</option>
                          <option value='3'>3 - Good</option>
                          <option value='4'>4 - Very Good</option>
                          <option value='5'>5 - Excellent</option>
                        </Form.Control>
                      </Form.Group>
                      <Form.Group className='mb-3' controlId='comment'>
                        <Form.Label>Comment</Form.Label>
                        <Form.Control
                          as='textarea'
                          rows={3}
                          required
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          className='form-control'
                        />
                      </Form.Group>
                      <Button
                        disabled={loadingProductReview}
                        type='submit'
                        variant='dark'
                        className='px-4'
                      >
                        Submit Review
                      </Button>
                    </Form>
                  ) : (
                    <Message>
                      Please <Link to='/login' style={{ textDecoration: 'underline', fontWeight: 550 }}>sign in</Link> to write a review
                    </Message>
                  )}
                </ListGroup.Item>
              </ListGroup>
            </Col>
          </Row>
        </>
      )}
    </AnimatePage>
  );
};

export default ProductScreen;
