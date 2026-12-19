import { sendGTMEvent } from "@next/third-parties/google";
import { GOOGLE_ADS_LEAD_CONVERSION } from "@/lib/site";

function gtag(...args: [string, string, Record<string, unknown>?]) {
  void args;
  window.dataLayer = window.dataLayer || [];
  // Google tag reads Arguments objects from dataLayer, not rest arrays.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function trackProjectEnquiry(projectType: string) {
  sendGTMEvent({
    event: "form_submit",
    form_name: "project_enquiry",
    project_type: projectType,
  });

  gtag("event", "generate_lead", {
    form_name: "project_enquiry",
    project_type: projectType,
  });

  gtag("event", "conversion", {
    send_to: GOOGLE_ADS_LEAD_CONVERSION,
    value: 1.0,
    currency: "USD",
  });
}
