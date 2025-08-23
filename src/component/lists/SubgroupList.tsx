import { Box } from "@mui/material";
import useMainStore from "../../store/store";
import SubgroupItem from "../SubgroupItem"

function SubgroupList() {
    const subgroups = useMainStore((state) => state.subgroups);
    const selectedGroupId = useMainStore((state)=> state.selectedGroupId);

    const selectedSubgroups = subgroups.filter(sub => {
        return sub.groupId === selectedGroupId 
    })
    
    return (
        <>
            {selectedSubgroups.map((item) => (
                <Box key={item.id} sx={{ width: 'calc(33% - 8px)', minWidth: 300, position: 'relative' }}>
                    <SubgroupItem subgroupId={item.id} />
                </Box>
            ))}
        </>
    );
}

export default SubgroupList;