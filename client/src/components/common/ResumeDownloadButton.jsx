import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import Button from "../ui/Button";
import { getResumeUrl } from "../../services/resumeService";

export default function ResumeDownloadButton({
  variant = "secondary",
  className = "",
  label = "Download Resume",
}) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);

    try {
      const resumeUrl = await getResumeUrl();
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to download resume",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      onClick={handleClick}
      disabled={loading}
    >
      <span className="flex items-center gap-2">
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Download size={16} />
        )}
        {loading ? "Loading..." : label}
      </span>
    </Button>
  );
}
