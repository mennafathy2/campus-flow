import client from './client';

export const getProfile = () => client.get('/profile').then((res) => res.data);

export const updateProfile = (profile) => client.put('/profile', profile).then((res) => res.data);

export const patchProfile = (changes) => client.patch('/profile', changes).then((res) => res.data);
