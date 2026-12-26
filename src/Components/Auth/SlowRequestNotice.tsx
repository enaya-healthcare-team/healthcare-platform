import { useEffect, useState } from "react";
import { Typography } from "@mui/material";

const SLOW_REQUEST_MS = 5000;

// Mounted only while a request is pending, so the timer starts on mount and is
// cleared on unmount (request finished or failed).
function SlowRequestTimer({ delayMs }: { delayMs: number }) {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setIsSlow(true), delayMs);
    return () => clearTimeout(id);
  }, [delayMs]);

  if (!isSlow) return null;

  return (
    <Typography
      variant="body2"
      color="text.secondary"
      sx={{ mt: 1, textAlign: "center" }}
    >
      قد يستغرق الأمر بضع لحظات…
    </Typography>
  );
}

type SlowRequestNoticeProps = {
  pending: boolean;
  delayMs?: number;
};

// Reassurance message shown when an auth request takes longer than delayMs.
function SlowRequestNotice({
  pending,
  delayMs = SLOW_REQUEST_MS,
}: SlowRequestNoticeProps) {
  if (!pending) return null;
  return <SlowRequestTimer delayMs={delayMs} />;
}

export default SlowRequestNotice;
