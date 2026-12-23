import { useEffect, useState } from "react";
import { COACH_ACCOUNTABLE_HOST_WORKSHOP_SCRIPT_SRC } from "@/lib/social";

type CoachAccountableHostEmbedProps = {
  className?: string;
  "data-testid"?: string;
};

/** Matches CoachAccountable's published offering iframe height. */
const INITIAL_HEIGHT_PX = 600;
const CA_ORIGIN = "https://www.coachaccountable.com";

/** Map the published offering script src to the widget iframe CA would inject. */
function widgetIframeSrcFromScript(scriptSrc: string): string {
  return scriptSrc.replace("/offering/S", "/offering/W");
}

/**
 * CoachAccountable workshop-hosting collection.
 * Mirrors their offering script (iframe) and grows with postMessage height
 * when the widget reports it. CSP must allow coachaccountable.com in frame-src.
 */
export function CoachAccountableHostEmbed({
  className,
  "data-testid": testId = "embed-coachaccountable-host-workshop",
}: CoachAccountableHostEmbedProps) {
  const iframeSrc = widgetIframeSrcFromScript(
    COACH_ACCOUNTABLE_HOST_WORKSHOP_SCRIPT_SRC,
  );
  const [height, setHeight] = useState(INITIAL_HEIGHT_PX);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== CA_ORIGIN) return;
      const data = event.data as { a?: string; h?: number } | null;
      if (
        data &&
        data.a === "tellHeight" &&
        typeof data.h === "number" &&
        data.h > 0
      ) {
        setHeight(data.h);
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className={className ?? "w-full"} data-testid={testId}>
      <iframe
        title="Host a Long Money Live workshop"
        src={iframeSrc}
        width="100%"
        height={height}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block w-full border-0"
        style={{ height }}
        sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-top-navigation allow-forms allow-popups"
      />
    </div>
  );
}
