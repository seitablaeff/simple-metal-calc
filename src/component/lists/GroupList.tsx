import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Button,
} from "@mui/material";
import FolderIcon from '@mui/icons-material/Folder';
import React, { useEffect } from "react";
import useMainStore from "../../store/store";
import ChangeGroupButton from "../buttons/ChangeGroupButton";

function GroupList() {
  const selectedGroupId = useMainStore((state) => state.selectedGroupId);
  const groups = useMainStore((state) => state.groups);
  const loadGroups = useMainStore((state) => state.loadGroups);
  const setSelectedGroup = useMainStore((state) => state.setSelectedGroup);

  useEffect(() => {
    loadGroups();
  }, [loadGroups]);

  const handleSelectGroup = (_event: React.MouseEvent, groupId: number) => {
    setSelectedGroup(groupId);
  };

  // Пустое состояние
  if (groups.length === 0) {
    return (
      <Box sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
        <Typography variant="body2" gutterBottom>
          Нет групп
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Добавьте первую группу, чтобы начать
        </Typography>
      </Box>
    );
  }

  return (
    <List component="nav" sx={{ py: 0 }}>
      {groups.map((group) => (
        <ListItemButton
          key={group.id}
          selected={selectedGroupId === group.id}
          onClick={(event) => handleSelectGroup(event, group.id)}
          sx={{
            borderRadius: 1,
            mb: 0.5,
            px: 1.5,
            py: 1,
            '&.Mui-selected': {
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
                color: 'inherit',
              },
              '&:hover': {
                bgcolor: 'primary.dark',
              },
            },
            '&:hover': {
              bgcolor: 'action.hover',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <FolderIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary={group.title}
            primaryTypographyProps={{
              noWrap: true,
              sx: { fontSize: '0.95rem' },
            }}
          />
          <ChangeGroupButton groupId={group.id} />
        </ListItemButton>
      ))}
    </List>
  );
}

export default GroupList;