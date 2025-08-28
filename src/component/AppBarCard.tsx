import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  InputBase,
  styled,
  alpha,
} from "@mui/material";
import AddSubgroupButton from "./buttons/AddSubgroupButton";
import SearchIcon from "@mui/icons-material/Search";
import useMainStore from "../store/store";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.primary.main, 0.08), // Очень лёгкий синий фон
  border: `1px solid`,
  borderColor: alpha(theme.palette.primary.main, 0.2), // Лёгкая синяя граница
  transition: "all 0.2s ease",
  marginLeft: theme.spacing(2),
  width: "auto",
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.main, 0.12),
    borderColor: alpha(theme.palette.primary.main, 0.3),
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 1),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: alpha(theme.palette.primary.main, 1), // Иконка — приглушённо синяя
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    width: "14ch",
    transition: theme.transitions.create(["width", "border"]),
    "&:focus": {
      width: "22ch",
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 1px`, // Лёгкая синяя тень
      borderColor: theme.palette.primary.main,
    },
  },
}));

function AppBarCard() {
  const drawerWidth = useMainStore((state) => state.drawerWidth);
  const selectedGroupId = useMainStore((state) => state.selectedGroupId);
  const groups = useMainStore((state) => state.groups);

  const selectedGroup = groups.find((group) => group.id === selectedGroupId);
  const selectedGroupTitle = selectedGroup
    ? selectedGroup.title
    : "Выберите группу";

  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        backgroundColor: "white",
        color: "black",
      }}
    >
      <Toolbar>
        <Typography
          noWrap
          sx={{
            fontWeight: 600,
            color: "primary.main", // или 'primary.main' — если хочешь синий
            fontSize: "1.25rem",
            lineHeight: 1.6,
            minWidth: 120,
            maxWidth: 300,
            textOverflow: "ellipsis",
            overflow: "hidden",
            display: "block",
          }}
        >
          {selectedGroupTitle}
        </Typography>

        {/* Растяжка — выталкивает группу элементов вправо */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Группа: поиск + кнопка, с отступом между собой */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Search sx={{ height: "40px" }}>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Поиск…"
              inputProps={{ "aria-label": "поиск" }}
              onChange={() => {}}
            />
          </Search>

          <AddSubgroupButton />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default AppBarCard;
