import Chip, { type ChipProps } from "@mui/material/Chip";
import BlockIcon from "@mui/icons-material/Block";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ScheduleIcon from "@mui/icons-material/Schedule";
import type { BasketStatus } from "@/lib/basket";

const statusLook: Record<BasketStatus, { label: string; color: ChipProps["color"]; icon: React.ReactElement }> = {
    reserved: { label: "Reserved", color: "info", icon: <ScheduleIcon /> },
    arrived: { label: "Arrived: ready for pickup", color: "success", icon: <CheckCircleIcon /> },
    cancelled: { label: "Cancelled", color: "default", icon: <BlockIcon /> },
};

type StatusChipProps = {
    status: BasketStatus;
    short?: boolean;
};

export default function StatusChip({ status, short = false }: StatusChipProps) {
    const look = statusLook[status];
    const label = short ? look.label.split(":")[0] : look.label;
    return <Chip icon={look.icon} label={label} color={look.color} size="small" sx={{ alignSelf: "flex-start" }} />;
}
