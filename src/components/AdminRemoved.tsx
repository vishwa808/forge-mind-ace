import { ReactNode } from "react";

const AdminRemoved: ReactNode = () => {
  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-bold text-primary mb-4">Admin Interface Removed</h2>
      <p className="text-muted-foreground mb-6">
        The admin page has been removed from the application for security reasons.
        All navigation links and references have been cleaned up.
      </p>
      <div className="bg-surface/40 p-6 rounded-lg max-w-md mx-auto">
        <p className="text-sm text-muted-foreground">
          Application is now focused on core services and client interactions.
        </p>
      </div>
    </div>
  );
};

export default AdminRemoved;