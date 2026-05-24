import React from 'react';
import { Table, Button } from 'react-bootstrap';
import { FaTrash, FaEdit, FaCheck, FaTimes } from 'react-icons/fa';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import AnimatePage from '../../components/AnimatePage';
import {
  useDeleteUserMutation,
  useGetUsersQuery,
} from '../../slices/usersApiSlice';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const UserListScreen = () => {
  const { data: users, refetch, isLoading, error } = useGetUsersQuery();

  const [deleteUser] = useDeleteUserMutation();

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  return (
    <AnimatePage>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
        Users Management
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
                <th>NAME</th>
                <th>EMAIL</th>
                <th>ADMIN</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td style={{ fontWeight: 600, fontSize: '0.825rem' }}>{user._id}</td>
                  <td style={{ fontWeight: 500 }}>{user.name}</td>
                  <td>
                    <a href={`mailto:${user.email}`} style={{ textDecoration: 'underline' }}>{user.email}</a>
                  </td>
                  <td>
                    {user.isAdmin ? (
                      <span className='text-success'><FaCheck size={12} /></span>
                    ) : (
                      <FaTimes style={{ color: 'var(--text-muted)' }} size={12} />
                    )}
                  </td>
                  <td>
                    {!user.isAdmin && (
                      <>
                        <Button
                          as={Link}
                          to={`/admin/user/${user._id}/edit`}
                          variant='light'
                          style={{ fontSize: '0.75rem', padding: '0.35rem 0.55rem', borderRadius: '6px' }}
                          className='me-2'
                        >
                          <FaEdit size={12} style={{ color: 'var(--text-secondary)' }} />
                        </Button>
                        <Button
                          variant='light'
                          style={{ fontSize: '0.75rem', padding: '0.35rem 0.55rem', borderRadius: '6px' }}
                          onClick={() => deleteHandler(user._id)}
                        >
                          <FaTrash size={12} style={{ color: '#ef4444' }} />
                        </Button>
                      </>
                    )}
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

export default UserListScreen;
