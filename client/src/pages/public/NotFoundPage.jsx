import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center rounded-[2rem] border border-white/10 bg-slate-900/60 p-8 text-center shadow-soft">
      <div className="max-w-md space-y-4">
        <p className="text-6xl font-semibold text-indigo-400">404</p>
        <h1 className="text-3xl font-semibold text-white">Page not found</h1>
        <p className="text-slate-300">
          The page you’re looking for may have moved or no longer exists.
        </p>
        <Link to="/">
          <Button className="mt-4">
            <ArrowLeft size={16} className="mr-2" /> Back Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
