"use client";

import { useEffect, useRef, useState } from "react";
import { SpreadsheetAgentBridge } from "@/lib/spreadsheet/agent-bridge";
import { createUniverSpreadsheet } from "@/lib/spreadsheet/univer-runtime";

type UniverStatus = "loading" | "ready" | "error";

export function UniverSpreadsheet() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bridgeRef = useRef(new SpreadsheetAgentBridge());
  const [status, setStatus] = useState<UniverStatus>("loading");

  useEffect(() => {
    let disposed = false;
    const bridge = bridgeRef.current;

    async function bootSpreadsheet() {
      if (!containerRef.current) {
        return;
      }

      try {
        const runtime = await createUniverSpreadsheet(containerRef.current);

        if (disposed) {
          runtime.dispose();
          return;
        }

        bridge.attach(runtime);
        setStatus("ready");
      } catch (error) {
        console.error("Failed to initialize Univer spreadsheet", error);
        setStatus("error");
      }
    }

    void bootSpreadsheet();

    return () => {
      disposed = true;
      bridge.dispose();
    };
  }, []);

  return (
    <section className="spreadsheet-shell" aria-label="Spreadsheet workspace">
      <aside className="agent-dock" aria-label="Agent workspace">
        <div className="agent-dock__status" data-status={status}>
          <span />
          <p>{status === "ready" ? "Spreadsheet ready" : "Starting spreadsheet"}</p>
        </div>
        <div className="agent-dock__body">
          <p>AI Agent</p>
          <div />
        </div>
      </aside>

      <div className="spreadsheet-stage">
        {status === "error" ? (
          <div className="spreadsheet-fallback" role="alert">
            Spreadsheet failed to start.
          </div>
        ) : null}
        <div ref={containerRef} className="univer-container" />
      </div>
    </section>
  );
}
