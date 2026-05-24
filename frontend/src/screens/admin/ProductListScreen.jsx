import { Table, Button, Row, Col } from 'react-bootstrap';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import { Link, useParams } from 'react-router-dom';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import Paginate from '../../components/Paginate';
import AnimatePage from '../../components/AnimatePage';
import {
  useGetProductsQuery,
  useDeleteProductMutation,
  useCreateProductMutation,
} from '../../slices/productsApiSlice';
import { toast } from 'react-toastify';

const ProductListScreen = () => {
  const { pageNumber } = useParams();

  const { data, isLoading, error, refetch } = useGetProductsQuery({
    pageNumber,
  });

  const [deleteProduct, { isLoading: loadingDelete }] =
    useDeleteProductMutation();

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  const [createProduct, { isLoading: loadingCreate }] =
    useCreateProductMutation();

  const createProductHandler = async () => {
    if (window.confirm('Are you sure you want to create a new product?')) {
      try {
        await createProduct();
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  return (
    <AnimatePage>
      <Row className='align-items-center mb-3'>
        <Col>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            Products Management
          </h1>
        </Col>
        <Col className='text-end'>
          <Button onClick={createProductHandler} variant='dark' style={{ padding: '0.55rem 1rem' }}>
            <FaPlus size={12} className='me-1' /> Create Product
          </Button>
        </Col>
      </Row>

      {loadingCreate && <Loader />}
      {loadingDelete && <Loader />}
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>{error?.data?.message || error.error}</Message>
      ) : (
        <>
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }} className='shadow-sm mb-4'>
            <Table hover responsive style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>NAME</th>
                  <th>PRICE</th>
                  <th>CATEGORY</th>
                  <th>BRAND</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.products.map((product) => (
                  <tr key={product._id}>
                    <td style={{ fontWeight: 600, fontSize: '0.825rem' }}>{product._id}</td>
                    <td style={{ fontWeight: 500 }}>{product.name}</td>
                    <td style={{ fontWeight: 600 }}>${product.price.toFixed(2)}</td>
                    <td>{product.category}</td>
                    <td>{product.brand}</td>
                    <td>
                      <Button
                        as={Link}
                        to={`/admin/product/${product._id}/edit`}
                        variant='light'
                        style={{ fontSize: '0.75rem', padding: '0.35rem 0.55rem', borderRadius: '6px' }}
                        className='me-2'
                      >
                        <FaEdit size={12} style={{ color: 'var(--text-secondary)' }} />
                      </Button>
                      <Button
                        variant='light'
                        style={{ fontSize: '0.75rem', padding: '0.35rem 0.55rem', borderRadius: '6px' }}
                        onClick={() => deleteHandler(product._id)}
                      >
                        <FaTrash size={12} style={{ color: '#ef4444' }} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
          <div className='d-flex justify-content-center mt-4'>
            <Paginate pages={data.pages} page={data.page} isAdmin={true} />
          </div>
        </>
      )}
    </AnimatePage>
  );
};

export default ProductListScreen;
