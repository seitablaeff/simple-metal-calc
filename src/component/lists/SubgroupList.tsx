import { Box } from "@mui/material";
import useMainStore from "../../store/store";
import SubgroupItem from "../SubgroupItem"

function SubgroupList() {
    const subgroups = useMainStore((state) => state.subgroups);
    const selectedGroupId = useMainStore((state) => state.selectedGroupId);

    const selectedSubgroups = subgroups.filter(sub => sub.groupId === selectedGroupId);

    return (
        <Box 
            sx={{ 
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: { xs: 2, sm: 3, md: 3 },
                width: '100%',
                maxWidth: '100%',
                '@media (min-width: 1200px)': {
                    gridTemplateColumns: 'repeat(3, 1fr)',
                },
                '@media (max-width: 1199px) and (min-width: 768px)': {
                    gridTemplateColumns: 'repeat(2, 1fr)',
                },
                '@media (max-width: 767px)': {
                    gridTemplateColumns: '1fr',
                    gap: 2,
                }
            }}
        >
            {selectedSubgroups.map((item) => (
                <Box
                    key={item.id}
                    sx={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        minHeight: { xs: 'auto', sm: 400 },
                    }}
                >
                    <SubgroupItem subgroupId={item.id} />
                </Box>
            ))}
        </Box>
    );
}

export default SubgroupList;