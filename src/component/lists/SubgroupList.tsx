import { Box } from "@mui/material";
import useMainStore from "../../store/store";
import SubgroupItem from "../SubgroupItem"

function SubgroupList() {
    const subgroups = useMainStore((state) => state.subgroups);
    const selectedGroupId = useMainStore((state) => state.selectedGroupId);

    const selectedSubgroups = subgroups.filter(sub => sub.groupId === selectedGroupId);

    return (
        <Box sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 2, 
            width: '100%',
            minHeight: 'fit-content',
            pb: 2
        }}>
            {selectedSubgroups.map((item) => (
                <Box
                    key={item.id}
                    sx={{
                        width: 'calc(33.333% - 16px)',
                        minWidth: 300,
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <SubgroupItem subgroupId={item.id} />
                </Box>
            ))}
        </Box>
    );
}

export default SubgroupList;