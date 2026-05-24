import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Rating from './Rating';

const Product = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card className='my-3 p-3' style={{ border: '1px solid var(--border-color)', background: '#ffffff', borderRadius: '12px' }}>
        <Link to={`/product/${product._id}`} style={{ display: 'block', overflow: 'hidden', borderRadius: '8px' }}>
          <Card.Img 
            src={product.image} 
            variant='top' 
            style={{ 
              transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)', 
              borderRadius: '8px' 
            }}
            className='product-card-img'
          />
        </Link>

        <Card.Body className='px-0 pb-0 pt-3'>
          <Link to={`/product/${product._id}`}>
            <Card.Title as='div' className='product-title' style={{ fontSize: '0.925rem', fontWeight: 600, letterSpacing: '-0.01em', marginBottom: '0.4rem' }}>
              <strong>{product.name}</strong>
            </Card.Title>
          </Link>

          <Card.Text as='div' className='mb-2'>
            <Rating
              value={product.rating}
              text={`${product.numReviews} reviews`}
            />
          </Card.Text>

          <Card.Text as='h3' className='product-price' style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>
            ${product.price}
          </Card.Text>
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default Product;

