import { List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { getAllGroups } from "../db/dbService";
import FolderIcon from '@mui/icons-material/Folder';
import React, { useEffect } from "react";
import { type Group } from "../db/db";

function GroupList() {
    const [selectedIndex, setSelectedIndex] = React.useState("");
    const [allGroups, setAllGroups] = React.useState<Group[]>([]);

    useEffect(() => {
        (async () => {
            const newGroups = await getAllGroups();
            setAllGroups(newGroups);
        })();
    }, []);

    const handleListItemClick = (_event: React.MouseEvent, groupId: string) => {
        setSelectedIndex(groupId);
    };

    return (
        <List component="nav" aria-label="main mailbox folders">
            {allGroups.map(group => (
                <ListItemButton
                    key={group.id}
                    selected={selectedIndex === group.id}
                    onClick={(event) => handleListItemClick(event, group.id)} // TODO логика добавления групп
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