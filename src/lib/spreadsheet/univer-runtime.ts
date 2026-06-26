import type { IWorkbookData } from "@univerjs/core";
import type { UniverSpreadsheetRuntime } from "./agent-bridge";

const WORKBOOK_ID = "agent-workbook";
const WORKSHEET_ID = "sheet-0001";

export async function createUniverSpreadsheet(
  container: HTMLElement,
): Promise<UniverSpreadsheetRuntime> {
  const [
    core,
    coreFacade,
    designLocale,
    docs,
    docsUI,
    docsUILocale,
    formulaEngine,
    renderEngine,
    sheets,
    sheetsLocale,
    sheetsFormula,
    sheetsFormulaFacade,
    sheetsFormulaUI,
    sheetsFormulaUILocale,
    sheetsNumfmt,
    sheetsNumfmtFacade,
    sheetsNumfmtUI,
    sheetsNumfmtUILocale,
    sheetsUI,
    sheetsUIFacade,
    sheetsUILocale,
    ui,
    uiFacade,
    uiLocale,
  ] = await Promise.all([
    import("@univerjs/core"),
    import("@univerjs/core/facade"),
    import("@univerjs/design/locale/en-US"),
    import("@univerjs/docs"),
    import("@univerjs/docs-ui"),
    import("@univerjs/docs-ui/locale/en-US"),
    import("@univerjs/engine-formula"),
    import("@univerjs/engine-render"),
    import("@univerjs/sheets"),
    import("@univerjs/sheets/locale/en-US"),
    import("@univerjs/sheets-formula"),
    import("@univerjs/sheets-formula/facade"),
    import("@univerjs/sheets-formula-ui"),
    import("@univerjs/sheets-formula-ui/locale/en-US"),
    import("@univerjs/sheets-numfmt"),
    import("@univerjs/sheets-numfmt/facade"),
    import("@univerjs/sheets-numfmt-ui"),
    import("@univerjs/sheets-numfmt-ui/locale/en-US"),
    import("@univerjs/sheets-ui"),
    import("@univerjs/sheets-ui/facade"),
    import("@univerjs/sheets-ui/locale/en-US"),
    import("@univerjs/ui"),
    import("@univerjs/ui/facade"),
    import("@univerjs/ui/locale/en-US"),
  ]);

  void sheetsFormulaFacade;
  void sheetsNumfmtFacade;
  void sheetsUIFacade;
  void uiFacade;

  const { LocaleType, LogLevel, Univer } = core;
  const { FUniver } = coreFacade;

  const univer = new Univer({
    locale: LocaleType.EN_US,
    locales: {
      [LocaleType.EN_US]: core.mergeLocales(
        designLocale.default,
        uiLocale.default,
        docsUILocale.default,
        sheetsLocale.default,
        sheetsUILocale.default,
        sheetsFormulaUILocale.default,
        sheetsNumfmtUILocale.default,
      ),
    },
    logLevel: LogLevel.WARN,
  });

  univer.registerPlugin(renderEngine.UniverRenderEnginePlugin);
  univer.registerPlugin(formulaEngine.UniverFormulaEnginePlugin);
  univer.registerPlugin(ui.UniverUIPlugin, { container });
  univer.registerPlugin(docs.UniverDocsPlugin);
  univer.registerPlugin(docsUI.UniverDocsUIPlugin);
  univer.registerPlugin(sheets.UniverSheetsPlugin);
  univer.registerPlugin(sheetsUI.UniverSheetsUIPlugin);
  univer.registerPlugin(sheetsFormula.UniverSheetsFormulaPlugin);
  univer.registerPlugin(sheetsFormulaUI.UniverSheetsFormulaUIPlugin);
  univer.registerPlugin(sheetsNumfmt.UniverSheetsNumfmtPlugin);
  univer.registerPlugin(sheetsNumfmtUI.UniverSheetsNumfmtUIPlugin);

  const workbook = univer.createUnit(
    core.UniverInstanceType.UNIVER_SHEET,
    createStarterWorkbook(LocaleType.EN_US),
  );
  const univerAPI = FUniver.newAPI(univer);
  const facadeWorkbook =
    univerAPI.getWorkbook(WORKBOOK_ID) ?? univerAPI.getActiveWorkbook();

  if (!facadeWorkbook) {
    univer.dispose();
    throw new Error("Univer initialized without an active workbook.");
  }

  return {
    univer,
    univerAPI,
    workbook: facadeWorkbook,
    dispose: () => {
      workbook.dispose();
      univer.dispose();
    },
  };
}

function createStarterWorkbook(locale: IWorkbookData["locale"]): Partial<IWorkbookData> {
  return {
    id: WORKBOOK_ID,
    name: "Agent Spreadsheet",
    appVersion: "0.25.0",
    locale,
    styles: {
      header: {
        bg: { rgb: "#0f172a" },
        cl: { rgb: "#ffffff" },
        bl: 1,
        ht: 2,
        vt: 2,
      },
      label: {
        bg: { rgb: "#e2e8f0" },
        cl: { rgb: "#0f172a" },
        bl: 1,
      },
      value: {
        cl: { rgb: "#0f172a" },
      },
    },
    sheetOrder: [WORKSHEET_ID],
    sheets: {
      [WORKSHEET_ID]: {
        id: WORKSHEET_ID,
        name: "Sheet 1",
        rowCount: 120,
        columnCount: 26,
        defaultColumnWidth: 110,
        defaultRowHeight: 28,
        cellData: {
          0: {
            0: { v: "Agent Workspace", s: "header" },
            1: { v: "Ready for commands", s: "header" },
          },
          2: {
            0: { v: "Metric", s: "label" },
            1: { v: "Value", s: "label" },
            2: { v: "Notes", s: "label" },
          },
          3: {
            0: { v: "Revenue", s: "value" },
            1: { v: 12500, s: "value" },
            2: { v: "Seed data for agent experiments", s: "value" },
          },
          4: {
            0: { v: "Cost", s: "value" },
            1: { v: 4200, s: "value" },
          },
          5: {
            0: { v: "Profit", s: "value" },
            1: { f: "=B4-B5", s: "value" },
          },
        },
        columnData: {
          0: { w: 160 },
          1: { w: 190 },
          2: { w: 300 },
        },
      },
    },
  };
}
