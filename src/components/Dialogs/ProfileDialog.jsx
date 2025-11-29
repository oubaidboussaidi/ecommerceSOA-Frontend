import React, { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    IconButton,
    Typography,
    Divider,
    CircularProgress
} from '@material-ui/core';
import CloseIcon from '@material-ui/icons/Close';
import Alert from '@material-ui/lab/Alert';
import { useDispatch, useSelector } from 'react-redux';
import authService from '../../services/authService';
import { setUserAction } from '../redux/actions/Actions';

const ProfileDialog = ({ open, onClose }) => {
    const dispatch = useDispatch();
    const currentUser = useSelector(state => state?.authReducer?.user);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: ''
    });

    const [passwordData, setPasswordData] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showPasswordSection, setShowPasswordSection] = useState(false);

    // Initialize form with current user data
    useEffect(() => {
        if (currentUser) {
            setFormData({
                firstName: currentUser.firstName || '',
                lastName: currentUser.lastName || '',
                email: currentUser.email || ''
            });
        }
    }, [currentUser]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError('');
        setSuccess('');
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({
            ...prev,
            [name]: value
        }));
        setError('');
        setSuccess('');
    };

    const handleUpdateProfile = async () => {
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const token = authService.getToken();
            const response = await authService.updateUser(formData, token);

            // Update user in localStorage and Redux
            const updatedUser = { ...currentUser, ...formData };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            dispatch(setUserAction(updatedUser));

            setSuccess('Profile updated successfully!');

            // Close dialog after 2 seconds
            setTimeout(() => {
                onClose();
                setSuccess('');
            }, 2000);
        } catch (err) {
            setError(err.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handleChangePassword = async () => {
        setError('');
        setSuccess('');

        // Validate passwords
        if (!passwordData.oldPassword || !passwordData.newPassword) {
            setError('Please fill in all password fields');
            return;
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setError('New passwords do not match');
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setError('New password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            const token = authService.getToken();
            await authService.changePassword(
                passwordData.oldPassword,
                passwordData.newPassword,
                token
            );

            setSuccess('Password changed successfully!');
            setPasswordData({
                oldPassword: '',
                newPassword: '',
                confirmPassword: ''
            });
            setShowPasswordSection(false);

            // Close dialog after 2 seconds
            setTimeout(() => {
                onClose();
                setSuccess('');
            }, 2000);
        } catch (err) {
            setError(err.message || 'Failed to change password');
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setError('');
        setSuccess('');
        setShowPasswordSection(false);
        setPasswordData({
            oldPassword: '',
            newPassword: '',
            confirmPassword: ''
        });
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6">My Profile</Typography>
                    <IconButton onClick={handleClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>

            <DialogContent dividers>
                {error && (
                    <Alert severity="error" style={{ marginBottom: '15px' }}>
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert severity="success" style={{ marginBottom: '15px' }}>
                        {success}
                    </Alert>
                )}

                {/* Profile Information Section */}
                <Typography variant="subtitle1" style={{ marginBottom: '15px', fontWeight: 600 }}>
                    Profile Information
                </Typography>

                <TextField
                    fullWidth
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    margin="normal"
                    variant="outlined"
                />

                <TextField
                    fullWidth
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    margin="normal"
                    variant="outlined"
                />

                <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    margin="normal"
                    variant="outlined"
                    disabled
                    helperText="Email cannot be changed"
                />

                <Box mt={2} mb={2}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleUpdateProfile}
                        disabled={loading}
                        fullWidth
                    >
                        {loading ? <CircularProgress size={24} /> : 'Update Profile'}
                    </Button>
                </Box>

                <Divider style={{ margin: '20px 0' }} />

                {/* Password Section */}
                {!showPasswordSection ? (
                    <Button
                        variant="outlined"
                        color="secondary"
                        onClick={() => setShowPasswordSection(true)}
                        fullWidth
                    >
                        Change Password
                    </Button>
                ) : (
                    <>
                        <Typography variant="subtitle1" style={{ marginBottom: '15px', fontWeight: 600 }}>
                            Change Password
                        </Typography>

                        <TextField
                            fullWidth
                            label="Current Password"
                            name="oldPassword"
                            type="password"
                            value={passwordData.oldPassword}
                            onChange={handlePasswordChange}
                            margin="normal"
                            variant="outlined"
                        />

                        <TextField
                            fullWidth
                            label="New Password"
                            name="newPassword"
                            type="password"
                            value={passwordData.newPassword}
                            onChange={handlePasswordChange}
                            margin="normal"
                            variant="outlined"
                        />

                        <TextField
                            fullWidth
                            label="Confirm New Password"
                            name="confirmPassword"
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={handlePasswordChange}
                            margin="normal"
                            variant="outlined"
                        />

                        <Box mt={2} display="flex" gap={2}>
                            <Button
                                variant="contained"
                                color="secondary"
                                onClick={handleChangePassword}
                                disabled={loading}
                                fullWidth
                            >
                                {loading ? <CircularProgress size={24} /> : 'Change Password'}
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => {
                                    setShowPasswordSection(false);
                                    setPasswordData({
                                        oldPassword: '',
                                        newPassword: '',
                                        confirmPassword: ''
                                    });
                                }}
                                fullWidth
                            >
                                Cancel
                            </Button>
                        </Box>
                    </>
                )}
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose} color="default">
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ProfileDialog;
