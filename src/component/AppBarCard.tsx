import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import AddSubgroupButton from "./buttons/AddSubgroupButton";
import useMainStore from "../store/store";

function AppBarCard() {
    const drawerWidth= useMainStore((state) => state.drawerWidth);
    const selectedGroupId = useMainStore((state) => state.selectedGroupId);
    const groups = useMainStore((state) => state.groups);

    const selectedGroup = groups.find(group => group.id === selectedGroupId);
    const selectedGroupTitle = selectedGroup ? selectedGroup.title : 'Выберите группу';

    return (
        <>
            <AppBar
                position="fixed"
                sx={{
                    width: `calc(100% - ${drawerWidth}px)`,
                    ml: `${drawerWidth}px`,
                    backgroundColor: "white"
                }}
            >
                <Toolbar>
                    {/* Заголовок слева */}
                    <Typography variant="h6" color="black">
                        {selectedGroupTitle}
                    </Typography>
                    {/* Этот Box займёт всё свободное пространство */}
                    <Box sx={{ flexGrow: 1 }} />
                    {/* TODO BE добавить функционал кнопки Добавить подгруппу */}
                    <AddSubgroupButton />
                </Toolbar>
            </AppBar>
        </>
    );
}

export default AppBarCard;