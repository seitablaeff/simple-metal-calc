import { Grid } from "@mui/material";
import useMainStore from "../../store/store";
import SubgroupItem from "../SubgroupItem"

function SubgroupList() {
    const subgroups = useMainStore((state) => state.subgroups);
    const selectedGroupId = useMainStore((state) => state.selectedGroupId);

    const selectedSubgroups = subgroups.filter(sub => sub.groupId === selectedGroupId);

    return (
        <Grid size={6} sx={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: 2, 
            width: '100%',
            minHeight: 'fit-content',
            pb: 2
        }}>
            {selectedSubgroups.map((item) => (
                <Grid
                    key={item.id}
                    sx={{
                        width: 'calc(50% - 16px)',
                        minWidth: "45%",
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%'
                    }}
                >
                    <SubgroupItem subgroupId={item.id} />
                </Grid>
            ))}
        </Grid>
    );
}

export default SubgroupList;