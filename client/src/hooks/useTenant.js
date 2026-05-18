import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from './useAuth';

export const useTenant = () => {
  const { user } = useAuth();
  const [organization, setOrganization] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrg = async () => {
      if (user?.organizationId) {
        try {
          const res = await api.get(`/organizations/${user.organizationId._id || user.organizationId}`);
          setOrganization(res.data.data);
        } catch (err) {
          console.error('Failed to fetch organization', err);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchOrg();
  }, [user]);

  return { organization, loading };
};
