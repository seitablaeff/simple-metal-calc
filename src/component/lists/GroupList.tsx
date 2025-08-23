import { List, ListItemButton, ListItemIcon, ListItemText, Box, Typography } from "@mui/material";
import FolderIcon from '@mui/icons-material/Folder';
import React, { useEffect } from "react";
import useMainStore from "../../store/store";
import ChangeGroupButton from "../buttons/ChangeGroupButton";

function GroupList() {
    // const [selectedIndex, setSelectedIndex] = React.useState(0);
    const selectedGroupID = useMainStore((state) => state.selectedGroupId);
    const allGroups = useMainStore((state) => state.groups);
    const loadGroups = useMainStore((state) => state.loadGroups);
    const setSelectedGroup = useMainStore((state) => state.setSelectedGroup);

    useEffect(() => {
        (async () => {
            loadGroups();
        })();
    }, []);

    // TODO BE добавить логику переключения групп
    const handleListItemClick = (_event: React.MouseEvent, groupId: number) => {
        setSelectedGroup(groupId)
    };

    if (allGroups.length === 0) {
        return (
            <Box sx={{ 
                p: 3, 
                textAlign: 'center',
                color: 'text.secondary'
            }}>
                <Typography variant="body2">
                    Группы не найдены
                </Typography>
            </Box>
        );
    }

    return (
        <List 
            component="nav" 
            aria-label="main mailbox folders"
            sx={{ 
                '& .MuiListItemButton-root': {
                    borderRadius: 2,
                    mx: 1,
                    mb: 1,
                    transition: 'all 0.2s ease-in-out',
                }
            }}
        >
            {allGroups.map(group => (
                <ListItemButton
                    key={group.id}
                    selected={selectedGroupID === group.id}
                    onClick={(event) => handleListItemClick(event, group.id)}
                    sx={(theme) => ({
                        '&.Mui-selected': {
                            bgcolor: theme.palette.primary.main,
                            color: theme.palette.primary.contrastText,
                            boxShadow: 2,
                            transform: 'translateX(4px)',
                            '& .MuiListItemIcon-root, & .MuiListItemText-primary, & .MuiIconButton-root': {
                                color: theme.palette.primary.contrastText,
                            },
                            '&:hover': {
                                bgcolor: theme.palette.primary.dark,
                                transform: 'translateX(6px)',
                            },
                        },
                        '&:hover': {
                            bgcolor: 'action.hover',
                            transform: 'translateX(2px)',
                        },
                        '& .MuiListItemIcon-root': {
                            minWidth: 40,
                        },
                        '& .MuiListItemText-primary': {
                            fontWeight: 500,
                        }
                    })}
                >
                    <ListItemIcon>
                        <FolderIcon />
                    </ListItemIcon>
                    <ListItemText 
                        primary={group.title} 
                        sx={{
                            '& .MuiListItemText-primary': {
                                fontSize: '0.95rem',
                            }
                        }}
                    />
                    <ChangeGroupButton />
                </ListItemButton>
            ))}
        </List>
    );
}

export default GroupList;
