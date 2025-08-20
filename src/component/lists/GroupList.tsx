import { List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import FolderIcon from '@mui/icons-material/Folder';
import React, { useEffect } from "react";
import { getAllGroups } from "../../db/dbService";
import type { Group } from "../../db/db";

function GroupList() {
    const [selectedIndex, setSelectedIndex] = React.useState("");
    const [allGroups, setAllGroups] = React.useState<Group[]>([]);

    useEffect(() => {
        (async () => {
            const newGroups = await getAllGroups();
            setAllGroups(newGroups);
        })();
    }, []);

    // TODO BE добавить логику переключения групп
    const handleListItemClick = (_event: React.MouseEvent, groupId: string) => {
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