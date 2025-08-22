import { IconButton, Menu, MenuItem } from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import React from "react";

function ChangeSubgroupButton() {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    // TODO BE добавить логику для кнопки Удалить вычисление
    function handleDeleteSubgroup(): void {
        throw new Error("Function not implemented.");
    }
    // TODO BE добаавить логику для кнопки Изменить название вычисления
    function handleChangeSubgroupTitle(): void {
        throw new Error("Function not implemented.");
    }

    return (
        <>
            <IconButton size="small" onClick={handleClick}>
                <MoreVert fontSize="small" />
            </IconButton>

            <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                slotProps={{
                    list: {
                        'aria-labelledby': 'basic-button',
                    },
                }}
            >
                <MenuItem onClick={handleChangeSubgroupTitle}>Редактировать</MenuItem>
                <MenuItem onClick={handleDeleteSubgroup}>Удалить</MenuItem>
            </Menu>
        </>
    );
}

export default ChangeSubgroupButton;