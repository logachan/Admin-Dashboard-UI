import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { userService } from '../services/userService';
import toast from 'react-hot-toast';
import { 
  Box, 
  Button, 
  Card, 
  CardContent, 
  CircularProgress, 
  Typography, 
  Grid, 
  TextField, 
  Divider,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon, Save as SaveIcon } from '@mui/icons-material';

export const UserFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEditMode);
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    website: '',
    companyName: '',
    city: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    if (isEditMode && id) {
      userService.getUser(parseInt(id, 10))
        .then((user) => {
          if(!active) return;
          setFormData({
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone,
            website: user.website,
            companyName: user.company.name,
            city: user.address.city,
          });
        })
        .catch(() => {
          if(!active) return;
          toast.error('Failed to fetch user. Navigating back.');
          navigate(-1);
        })
        .finally(() => {
          if(active) setInitialLoading(false);
        });
    } else {
      setInitialLoading(false);
    }
    return () => { active = false; };
  }, [id, isEditMode, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the errors in the form.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        phone: formData.phone,
        website: formData.website,
        address: {
          street: '', suite: '', city: formData.city, zipcode: '', geo: { lat: '', lng: '' }
        },
        company: {
          name: formData.companyName, catchPhrase: '', bs: ''
        }
      };

      if (isEditMode) {
        await userService.updateUser(parseInt(id!, 10), payload);
        toast.success(`User updated successfully!`);
      } else {
        await userService.createUser(payload);
        toast.success(`User created successfully!`);
      }
      navigate('/users');
    } catch {
      toast.error(`Failed to ${isEditMode ? 'update' : 'create'} user.`);
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box maxWidth="md" mx="auto">
      <Box mb={4}>
        <Button 
          variant="outlined" 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)}
          sx={{ color: 'text.secondary', borderColor: 'divider' }}
        >
          Back
        </Button>
      </Box>

      <Card elevation={2} sx={{ borderRadius: 3 }}>
        <Box p={3} pb={2}>
          <Typography variant="h5" component="h2" fontWeight="bold">
            {isEditMode ? 'Edit User' : 'Add New User'}
          </Typography>
        </Box>
        <Divider />
        <CardContent sx={{ p: 4 }}>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField 
                  fullWidth 
                  required 
                  label="Full Name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  error={!!errors.name}
                  helperText={errors.name}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField 
                  fullWidth 
                  required 
                  label="Username" 
                  name="username" 
                  value={formData.username} 
                  onChange={handleChange} 
                  error={!!errors.username}
                  helperText={errors.username}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField 
                  fullWidth 
                  required 
                  type="email" 
                  label="Email Address" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  error={!!errors.email}
                  helperText={errors.email}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField 
                  fullWidth 
                  label="Phone Number" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange} 
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField 
                  fullWidth 
                  label="City" 
                  name="city" 
                  value={formData.city} 
                  onChange={handleChange} 
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField 
                  fullWidth 
                  label="Company Name" 
                  name="companyName" 
                  value={formData.companyName} 
                  onChange={handleChange} 
                />
              </Grid>
              <Grid size={12}>
                <TextField 
                  fullWidth 
                  label="Website" 
                  name="website" 
                  value={formData.website} 
                  onChange={handleChange} 
                />
              </Grid>
              <Grid size={12}>
                <Divider sx={{ my: 2 }} />
                <Box display="flex" justifyContent="flex-end" gap={2}>
                  <Button variant="outlined" color="inherit" onClick={() => navigate(-1)} disabled={loading}>
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    variant="contained" 
                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
                    disabled={loading}
                    sx={{ px: 4 }}
                  >
                    {isEditMode ? 'Update User' : 'Create User'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};
