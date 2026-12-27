import { Avatar } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

// Leading honorifics to ignore when deriving the initial. Longer titles come
// first so "دكتورة" is matched before "دكتور".
const NAME_TITLES = ["دكتورة", "دكتور", "د.", "د/"];

function getUserInitial(name?: string | null): string {
  if (!name) return "";

  let value = name.trim();
  const title = NAME_TITLES.find((prefix) => value.startsWith(prefix));
  if (title) {
    value = value.slice(title.length).trim();
  }

  return value.charAt(0).toUpperCase();
}

interface UserAvatarProps {
  name?: string | null;
  sx?: SxProps<Theme>;
}

const baseSx: SxProps<Theme> = {
  bgcolor: "#D1FAE5",
  color: "primary.main",
  fontWeight: 700,
  fontFamily: "Tajawal, sans-serif",
};

function UserAvatar({ name, sx }: UserAvatarProps) {
  const initial = getUserInitial(name);

  return (
    <Avatar alt={name?.trim() ?? ""} sx={[baseSx, ...(Array.isArray(sx) ? sx : [sx])]}>
      {initial || <PersonOutlineOutlinedIcon />}
    </Avatar>
  );
}

export default UserAvatar;
