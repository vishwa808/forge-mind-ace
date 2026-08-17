import { Sonner } from "sonner";
import { useState } from "react";

const Toast = () => {
  const [toast, setToast] = useState(null);
  
  return (
    <Sonner.Provider>
      {toast && (
        <Sonner.toast>
          {toast}
        </Sonner.toast>
      )}
    </Sonner.Provider>
  );
};

export default Toast;