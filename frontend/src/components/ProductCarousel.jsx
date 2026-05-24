import { Link } from 'react-router-dom';
import { Carousel, Image } from 'react-bootstrap';
import Message from './Message';
import { useGetTopProductsQuery } from '../slices/productsApiSlice';

const ProductCarousel = () => {
  const { data: products, isLoading, error } = useGetTopProductsQuery();

  return isLoading ? null : error ? (
    <Message variant='danger'>{error?.data?.message || error.error}</Message>
  ) : (
    <Carousel pause='hover' className='mb-4' style={{ background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
      {products.map((product) => (
        <Carousel.Item key={product._id} style={{ height: '340px' }}>
          <Link to={`/product/${product._id}`} className='d-flex align-items-center justify-content-center h-100 position-relative'>
            <Image 
              src={product.image} 
              alt={product.name} 
              fluid 
              style={{ 
                height: '100%', 
                width: 'auto', 
                objectFit: 'contain', 
                padding: '2rem 1rem 5rem 1rem' 
              }} 
            />
            <Carousel.Caption style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(to top, rgba(9, 9, 11, 0.85) 0%, rgba(9, 9, 11, 0) 100%)',
              padding: '2rem 1.5rem 1.5rem 1.5rem',
              textAlign: 'left'
            }}>
              <h2 style={{ color: '#ffffff', fontSize: '1.25rem', fontWeight: 600, margin: 0, letterSpacing: '-0.02em' }}>
                {product.name} — ${product.price}
              </h2>
            </Carousel.Caption>
          </Link>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default ProductCarousel;
