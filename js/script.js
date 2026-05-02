const FOLDER_ID = "17sDjWGMOREZ0Fk4iy3TEl0X82GDNW5Ur"; // ID da pasta 02_Fotos_Educandos

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetLancamentos = ss.getSheetByName("Lancamentos");
    
    // Rota para o ADM confirmar faturamento
    if (data.action === "confirmarBaixa") {
      return confirmarBaixaFinanceira(data.rowId);
    }

    // Rota para Novo Lançamento (Professor)
    let urlFoto = "";
    if (data.base64) {
      const folder = DriveApp.getFolderById(FOLDER_ID);
      const blob = Utilities.newBlob(Utilities.base64Decode(data.base64), "image/jpeg", `foto_${Date.now()}.jpg`);
      const file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      urlFoto = file.getUrl();
    }

    sheetLancamentos.appendRow([
      new Date(),           // A: Data/Hora
      data.educador,        // B: Educador
      data.educando,        // C: Educando
      data.curso,           // D: Curso
      data.periodo,         // E: Periodo
      data.quantidade,      // F: Qtd_Retirada
      data.quantidade,      // G: Qtd_Vendida
      0,                    // H: Qtd_Devolvida
      data.quantidade * 20, // I: Valor_Arrecadado
      urlFoto,              // J: Foto_URL
      "VENDA",              // K: Tipo_Operacao
      data.kitNum,          // L: Kit_Inicial / Kit_Final
      "-",                  // M: Origem / Destino
      data.pagamento,       // N: Forma_Pagamento
      "PENDENTE",           // O: Status_Financeiro
      ""                    // P: Comprovante_ID
    ]);

    return ContentService.createTextOutput(JSON.stringify({ "result": "success" })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "message": error.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ranking = ss.getSheetByName("Resumo_Ranking").getDataRange().getValues();
  const lancamentos = ss.getSheetByName("Lancamentos").getDataRange().getValues();
  
  return ContentService.createTextOutput(JSON.stringify({ ranking, lancamentos })).setMimeType(ContentService.MimeType.JSON);
}

function confirmarBaixaFinanceira(rowId) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Lancamentos");
  // O rowId aqui será o índice da linha na planilha
  sheet.getRange(rowId, 15).setValue("LIQUIDADO");
  return ContentService.createTextOutput(JSON.stringify({ "result": "success" })).setMimeType(ContentService.MimeType.JSON);
}