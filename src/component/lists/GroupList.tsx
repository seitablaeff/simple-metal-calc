import { List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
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

    // Убираем дублирующий useEffect
    // useEffect(() => {
    //     (async () => {
    //         loadGroups();
    //     })();
    // }, []);

    // TODO BE добавить логику переключения групп
    const handleListItemClick = (_event: React.MouseEvent, groupId: number) => {
        setSelectedGroup(groupId)
    };

    return (
        <List component="nav" aria-label="main mailbox folders">
            {allGroups.map(group => (
                <ListItemButton
                    key={group.id}
                    selected={selectedGroupID === group.id}
                    onClick={(event) => handleListItemClick(event, group.id)}
                    sx={(theme) => ({
                        '&.Mui-selected': {
                            bgcolor: theme.palette.primary.main,
                            color: theme.palette.primary.contrastText,
                            '& .MuiListItemIcon-root, & .MuiListItemText-primary, & .MuiIconButton-root': {
                                color: theme.palette.primary.contrastText, // белый цвет для всех иконок
                            },
                            '&:hover': {
                                bgcolor: theme.palette.primary.dark,
                            },
                        },
                        '&:hover': {
                            bgcolor: 'action.hover',
                        },
                    })}
                >
                    <ListItemIcon>
                        <FolderIcon />
                    </ListItemIcon>
                    <ListItemText primary={group.title} />
                    <ChangeGroupButton />
                </ListItemButton>
            ))}
        </List>
    );
}

export default GroupList;
