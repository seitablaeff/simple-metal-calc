import { Paper, styled, Typography } from "@mui/material";

const SubgroupItem = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

function DefaultSubgroupItem() {
    return (
        <>
            <SubgroupItem>
                <Typography variant="h6" gutterBottom>Подгруппы</Typography>
                <Typography variant="body2" color="text.secondary">
                    Пока нет подгрупп
                </Typography>
            </SubgroupItem>
        </>
    );
}

export default DefaultSubgroupItem;