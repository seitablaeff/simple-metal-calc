import { List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import FolderIcon from '@mui/icons-material/Folder';
import React, { useEffect } from "react";
import useMainStore from "../../store/store";

function GroupList() {
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const allGroups = useMainStore((state) => state.groups);
    const setAllGroups= useMainStore((state) => state.setAllGroups);

    useEffect(() => {
        (async () => {
            setAllGroups();
        })();
    }, []);

    // TODO BE добавить логику переключения групп
    const handleListItemClick = (_event: React.MouseEvent, groupId: number) => {
        setSelectedIndex(groupId);
    };

    return (
        <List component="nav" aria-label="main mailbox folders">
            {allGroups.map(group => (
                <ListItemButton
                    key={group.id}
                    selected={selectedIndex === group.id}
                    onClick={(event) => handleListItemClick(event, group.id)} 
                >
                    <ListItemIcon>
                        <FolderIcon />
                    </ListItemIcon>
                    <ListItemText primary={group.title} />
                </ListItemButton>
            ))}
        </List>
    );
}

export default GroupList;
