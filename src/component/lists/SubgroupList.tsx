// SubgroupList.tsx
import { Grid } from "@mui/material";
import useMainStore from "../../store/store";
import SubgroupItem from "../SubgroupItem";

function SubgroupList() {
  const subgroups = useMainStore((state) => state.subgroups);
  const selectedGroupId = useMainStore((state) => state.selectedGroupId);

  const selectedSubgroups = subgroups.filter(
    (sub) => sub.groupId === selectedGroupId
  );

  return (
    <Grid
      container
      spacing={2}
      size={{ xs: 12 }}
      sx={{
        width: "100%",
        pb: 2,
      }}
    >
      {selectedSubgroups.map((item) => (
        <Grid
          key={item.id}
          size={{ xs: 12, sm: 6 }} // на мобильных — 100%, на sm+ — 50%
        >
          <SubgroupItem subgroupId={item.id} />
        </Grid>
      ))}
    </Grid>
  );
}

export default SubgroupList;