import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { userService } from '../services/userService';
import type { User } from '../types';
import { 
  Box, 
  Button, 
  Card, 
  CardContent, 
  CircularProgress, 
  Typography, 
  Avatar, 
  Grid, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
} from '@mui/material';
import { 
  ArrowBack as ArrowBackIcon, 
  Mail as MailIcon, 
  Phone as PhoneIcon, 
  Language as LanguageIcon, 
  LocationOn as LocationOnIcon, 
  Business as BusinessIcon,
  Edit as EditIcon
} from '@mui/icons-material';

export const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchUser(parseInt(id, 10));
    }
  }, [id]);

  const fetchUser = async (userId: number) => {
    try {
      setLoading(true);
      const data = await userService.getUser(userId);
      setUser(data);
    } catch {
      setError('Failed to fetch user details.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !user) {
    return (
      <Box textAlign="center" py={5}>
        <Typography color="error" gutterBottom>{error || 'User not found'}</Typography>
        <Button variant="outlined" onClick={() => navigate(-1)} startIcon={<ArrowBackIcon />}>
          Go Back
        </Button>
      </Box>
    );
  }

  return (
    <Box maxWidth="md" mx="auto">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Button 
          variant="outlined" 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)}
          sx={{ color: 'text.secondary', borderColor: 'divider' }}
        >
          Back to Users
        </Button>
        <Button 
          variant="contained" 
          startIcon={<EditIcon />}
          onClick={() => navigate(`/users/${user.id}/edit`)}
        >
          Edit User
        </Button>
      </Box>

      <Card elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <Box 
          sx={{ 
            bgcolor: 'primary.main', 
            color: 'primary.contrastText', 
            p: 4, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 3 
          }}
        >
          <Avatar 
            sx={{ 
              width: 100, 
              height: 100, 
              bgcolor: 'background.paper', 
              color: 'primary.main',
              fontSize: '3rem',
              fontWeight: 'bold'
            }}
          >
            {user.name.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="h4" component="h2" fontWeight="bold">
              {user.name}
            </Typography>
            <Typography variant="h6" color="primary.light">
              @{user.username}
            </Typography>
          </Box>
        </Box>
        
        <CardContent sx={{ p: 4 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="h6" borderBottom={1} borderColor="divider" pb={1} mb={2}>
                Contact Info
              </Typography>
              <List disablePadding>
                <ListItem disableGutters>
                  <ListItemIcon sx={{ minWidth: 40 }}><MailIcon color="primary" /></ListItemIcon>
                  <ListItemText primary={user.email} />
                </ListItem>
                <ListItem disableGutters>
                  <ListItemIcon sx={{ minWidth: 40 }}><PhoneIcon color="primary" /></ListItemIcon>
                  <ListItemText primary={user.phone} />
                </ListItem>
                <ListItem disableGutters>
                  <ListItemIcon sx={{ minWidth: 40 }}><LanguageIcon color="primary" /></ListItemIcon>
                  <ListItemText 
                    primary={
                      <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer" style={{ color: '#6366f1', textDecoration: 'none' }}>
                        {user.website}
                      </a>
                    } 
                  />
                </ListItem>
              </List>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="h6" borderBottom={1} borderColor="divider" pb={1} mb={2}>
                Address
              </Typography>
              <List disablePadding>
                <ListItem disableGutters sx={{ alignItems: 'flex-start' }}>
                  <ListItemIcon sx={{ minWidth: 40, mt: 0.5 }}><LocationOnIcon color="primary" /></ListItemIcon>
                  <ListItemText 
                    primary={`${user.address.street}, ${user.address.suite}`} 
                    secondary={`${user.address.city}, ${user.address.zipcode}`}
                  />
                </ListItem>
              </List>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="h6" borderBottom={1} borderColor="divider" pb={1} mb={2}>
                Company
              </Typography>
              <List disablePadding>
                <ListItem disableGutters sx={{ alignItems: 'flex-start' }}>
                  <ListItemIcon sx={{ minWidth: 40, mt: 0.5 }}><BusinessIcon color="primary" /></ListItemIcon>
                  <ListItemText 
                    primary={user.company.name} 
                    primaryTypographyProps={{ fontWeight: 'bold' }}
                    secondary={
                      <>
                        <Typography component="span" variant="body2" display="block" fontStyle="italic">
                          "{user.company.catchPhrase}"
                        </Typography>
                        <Typography component="span" variant="body2" display="block" color="text.secondary">
                          {user.company.bs}
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
              </List>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};
