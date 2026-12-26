import { useEffect, useEffectEvent, useRef, useState } from "react";

import { getBusinessById } from "../services/businessService";
import {
  confirmStripePayment, payWithoutStripe, startStripePayment
} from "../services/paymentService";
import { loadResource } from "./useResource";

// Long enough to read the progress, even when the server answers at once
const MIN_PROCESSING = 1800;

const wait = (time) => new Promise((resolve) => setTimeout(resolve, time));

// Pays for one website, with Stripe or with the built-in test payment.
// "sessionId" is set when the client is just back from Stripe's page.
// "beforePaying" runs first: the website goes live with what it saved.
function useCheckout({ websiteId, sessionId, beforePaying }) {
  // "", "simulated", "opening" or "confirming"
  const [step, setStep] = useState(sessionId ? "confirming" : "");
  const [payError, setPayError] = useState("");
  const [returnError, setReturnError] = useState("");
  const [result, setResult] = useState(null);
  const busy = useRef(false);

  const start = (nextStep) => {
    busy.current = true;
    setStep(nextStep);
    setPayError("");
    setReturnError("");
  };

  const stop = () => {
    busy.current = false;
    setStep("");
  };

  const showResult = ({ website, payment }) => {
    setResult({ website, payment });
    ["/website", "/orders"].forEach(loadResource);
  };

  const pay = async (method, planName, mockOutcome = "success") => {
    if (busy.current) return;

    start(method === "stripe" ? "opening" : "simulated");

    try {
      await beforePaying();

      if (method === "stripe") {
        // The progress stays until Stripe's page takes over
        window.location.assign(await startStripePayment(websiteId, planName));
        return;
      }

      const [paid] = await Promise.all([
        payWithoutStripe(websiteId, planName, mockOutcome),
        wait(MIN_PROCESSING)
      ]);

      showResult(paid);
    } catch (error) {
      if (error.paymentStatus) {
        // A recorded pending/failed mock attempt must never be mistaken for a
        // paid website after the client checks for a lost success response.
        loadResource("/orders");
        setPayError(error.message);
      } else {
        // The payment may have gone through even though the reply was lost,
        // so check before letting the client pay again.
        const saved = await getBusinessById(websiteId).catch(() => null);

        if (saved?.website?.isPaid) showResult(saved);
        else setPayError(error.message);
      }
    }

    stop();
  };

  const confirm = async () => {
    try {
      const [paid] = await Promise.all([
        confirmStripePayment(sessionId),
        wait(MIN_PROCESSING)
      ]);

      showResult(paid);
    } catch (error) {
      setReturnError(error.message);
    }

    stop();
  };

  const confirmAgain = () => {
    if (busy.current) return;

    start("confirming");
    confirm();
  };

  const confirmOnReturn = useEffectEvent(() => {
    if (busy.current) return;

    busy.current = true;
    confirm();
  });

  useEffect(() => {
    if (sessionId) confirmOnReturn();
  }, [sessionId]);

  // The browser's Back button on Stripe's page can show this page exactly as
  // it was left, with the progress still open
  useEffect(() => {
    const onShow = ({ persisted }) => {
      if (!persisted) return;

      busy.current = false;
      setStep("");
    };

    window.addEventListener("pageshow", onShow);

    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  return {
    step, payError, returnError, result, pay, confirmAgain,
    clearPayError: () => setPayError("")
  };
}

export default useCheckout;
