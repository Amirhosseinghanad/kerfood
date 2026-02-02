import React, { useState } from "react";
import StatusHandler from "./StatusHandler";

const RenderStep = () => {
  const [step, setStep] = useState(1);

  const render = () => {
    switch (step) {
      case 1:
        return <StatusHandler setStep={setStep} />;

      case 2:
        return <div>GET EMAIL CODE</div>;
      case 3:
        return <div>SIGNUPUSER</div>;
    }
  };

  return render();
};

export default RenderStep;
