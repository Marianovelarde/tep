import  React from 'react';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import  AvatarChat from '../../../assets/avatarUser/Avatar.jpg'


export default function ImgAvatar() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar  alt="imagen" src={AvatarChat}  />
    </Stack>
  );
}