import { Table, Button } from 'react-bootstrap';
import { FaTimes } from 'react-icons/fa';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import AnimatePage from '../../components/AnimatePage';
import { useGetOrdersQuery } from '../../slices/ordersApiSlice';
import { Link } from 'react-router-dom';

const OrderListScreen = () => {
  const { data: orders, isLoading, error } = useGetOrdersQuery();

  return (
    <AnimatePage>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
        Orders Management
      </h1>
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }} className='shadow-sm'>
          <Table hover responsive style={{ margin: 0 }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>USER</th>
                <th>DATE</th>
                <th>TOTAL</th>
                <th>PAID</th>
                <th>DELIVERED</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td style={{ fontWeight: 600, fontSize: '0.825rem' }}>{order._id}</td>
                  <td>{order.user && order.user.name}</td>
                  <td>{order.createdAt.substring(0, 10)}</td>
                  <td style={{ fontWeight: 600 }}>${order.totalPrice.toFixed(2)}</td>
                  <td>
                    {order.isPaid ? (
                      <span className='text-success' style={{ fontSize: '0.825rem', fontWeight: 550 }}>
                        {order.paidAt.substring(0, 10)}
                      </span>
                    ) : (
                      <FaTimes style={{ color: 'var(--text-muted)' }} size={12} />
                    )}
                  </td>
                  <td>
                    {order.isDelivered ? (
                      <span className='text-success' style={{ fontSize: '0.825rem', fontWeight: 550 }}>
                        {order.deliveredAt.substring(0, 10)}
                      </span>
                    ) : (
                      <FaTimes style={{ color: 'var(--text-muted)' }} size={12} />
                    )}
                  </td>
                  <td>
                    <Button
                      as={Link}
                      to={`/order/${order._id}`}
                      variant='light'
                      style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem', borderRadius: '6px' }}
                    >
                      Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </AnimatePage>
  );
};

export default OrderListScreen;
