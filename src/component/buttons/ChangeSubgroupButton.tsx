import { IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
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
            <Tooltip title="Действия с подгруппой" arrow placement="top">
                <IconButton 
                    size="small" 
                    onClick={handleClick}
                    sx={{
                        backgroundColor: 'rgba(139, 92, 246, 0.1)',
                        color: 'secondary.main',
                        border: '1px solid',
                        borderColor: 'secondary.light',
                        width: 32,
                        height: 32,
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                            backgroundColor: 'secondary.main',
                            color: 'white',
                            transform: 'scale(1.1)',
                            boxShadow: 2,
                        },
                        '&:active': {
                            transform: 'scale(0.95)',
                        }
                    }}
                >
                    <MoreVert fontSize="small" />
                </IconButton>
            </Tooltip>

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
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                        boxShadow: 4,
                        mt: 1,
                    }
                }}
            >
                <MenuItem 
                    onClick={handleChangeSubgroupTitle}
                    sx={{ 
                        borderRadius: 1, 
                        mx: 1, 
                        my: 0.5,
                        '&:hover': {
                            backgroundColor: 'secondary.light',
                            color: 'white',
                        }
                    }}
                >
                    Редактировать
                </MenuItem>
                <MenuItem 
                    onClick={handleDeleteSubgroup}
                    sx={{ 
                        borderRadius: 1, 
                        mx: 1, 
                        my: 0.5,
                        color: 'error.main',
                        '&:hover': {
                            backgroundColor: 'error.light',
                            color: 'white',
                        }
                    }}
                >
                    Удалить
                </MenuItem>
            </Menu>
        </>
    );
}

export default ChangeSubgroupButton;