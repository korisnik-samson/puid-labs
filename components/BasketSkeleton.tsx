import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";

export default function BasketSkeleton() {
    return (
        <Stack spacing={2} aria-busy="true" aria-label="Loading your basket">
            <Skeleton variant="rounded" height={72} />
            <Skeleton variant="rounded" height={150} />
            <Skeleton variant="rounded" height={150} />
        </Stack>
    );
}
