import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary">404</h1>
        <p className="text-2xl md:text-3xl font-light text-muted-foreground mt-4">
          Oops! Page not found.
        </p>
        <p className="mt-6 text-lg text-muted-foreground">
          The page you are looking for does not exist.
        </p>
        <div className="mt-8">
          <Link to="/">
            <Button>Go back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound; 