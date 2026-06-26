import type { IWorkbookData, Univer } from "@univerjs/core";
import type { FUniver } from "@univerjs/core/facade";
import type { FWorkbook } from "@univerjs/sheets/facade";

export type UniverSpreadsheetRuntime = {
  univer: Univer;
  univerAPI: FUniver;
  workbook: FWorkbook;
  dispose: () => void;
};

export class SpreadsheetAgentBridge {
  private runtime: UniverSpreadsheetRuntime | null = null;

  attach(runtime: UniverSpreadsheetRuntime) {
    this.runtime = runtime;
  }

  detach() {
    this.runtime = null;
  }

  get api() {
    return this.runtime?.univerAPI ?? null;
  }

  get activeWorkbook() {
    return this.runtime?.univerAPI.getActiveWorkbook() ?? null;
  }

  saveSnapshot(): IWorkbookData | null {
    return this.activeWorkbook?.save() ?? null;
  }

  dispose() {
    this.runtime?.dispose();
    this.detach();
  }
}
