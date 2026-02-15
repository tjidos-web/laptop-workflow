
import { WorkflowConfig, DeptMapping } from '../types';

export const generateGASCode = (config: WorkflowConfig, mappings: DeptMapping[]) => {
  const mappingString = JSON.stringify(mappings, null, 2);

  return `/**
 * PYC Foods Corporation - Automated Laptop Workflow
 * Generated at ${new Date().toLocaleString()}
 */

const CONFIG = {
  COMPANY_NAME: "${config.companyName}",
  CFO_EMAIL: "${config.cfoEmail}",
  IT_EMAIL: "${config.itEmail}",
  HR_EMAIL: "${config.hrEmail}",
  SHEET_NAME: "${config.sheetName}",
  MAPPINGS: ${mappingString}
};

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
    
    if (!sheet) {
      sheet = ss.insertSheet(CONFIG.SHEET_NAME);
      sheet.appendRow(['Name', 'Position', 'Reason', 'Department', 'Manager', 'Email', 'Status']);
    }

    const rowData = [data.name, data.position, data.reason, data.department, data.manager, data.email, 'Pending'];
    sheet.appendRow(rowData);
    const newId = sheet.getLastRow();
    
    processSubmission(newId, data);
    
    return ContentService.createTextOutput(JSON.stringify({result: 'success', id: newId}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({result: 'error', message: err.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const action = e.parameter.action; 
  
  // NEW: Fetch all data for the Dashboard
  if (action === 'getData') {
    try {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
      if (!sheet) return ContentService.createTextOutput(JSON.stringify([])).setMimeType(ContentService.MimeType.JSON);
      
      const rows = sheet.getDataRange().getValues();
      const headers = rows[0];
      const data = rows.slice(1).map((row, index) => {
        let obj = { id: index + 2 }; // Row number
        headers.forEach((header, i) => {
          obj[header.toLowerCase()] = row[i];
        });
        return obj;
      });
      
      return ContentService.createTextOutput(JSON.stringify(data))
        .setMimeType(ContentService.MimeType.JSON);
    } catch (err) {
      return ContentService.createTextOutput(JSON.stringify({error: err.toString()}))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }

  // Approval Logic
  const step = e.parameter.step; 
  const id = parseInt(e.parameter.id);
  
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
    const rowValues = sheet.getRange(id, 1, 1, 6).getValues()[0];
    const request = { id: id, name: rowValues[0], position: rowValues[1], reason: rowValues[2], department: rowValues[3], manager: rowValues[4], email: rowValues[5] };

    if (action === 'approve') {
      if (step === 'BUH') {
        sheet.getRange(id, 7).setValue("Pending CFO Approval");
        sendApprovalEmail(CONFIG.CFO_EMAIL, "CFO_APPROVAL", request);
      } else {
        sheet.getRange(id, 7).setValue("Approved - Deploying");
        sendFinalApproval(request);
      }
      return HtmlService.createHtmlOutput("<div style='text-align:center;padding:50px;font-family:sans-serif;'><h2 style='color:#10b981;'>Approved!</h2><p>Process updated in Google Sheets.</p></div>");
    } else {
      sheet.getRange(id, 7).setValue("Disapproved");
      sendRejectionNotice(request, step);
      return HtmlService.createHtmlOutput("<div style='text-align:center;padding:50px;font-family:sans-serif;'><h2 style='color:#ef4444;'>Disapproved</h2></div>");
    }
  } catch (err) {
    return HtmlService.createHtmlOutput("<h2>Error: " + err.message + "</h2>");
  }
}

function processSubmission(id, request) {
  const buhMapping = CONFIG.MAPPINGS.find(m => m.department.toLowerCase().trim() === request.department.toLowerCase().trim());
  if (buhMapping) {
    sendApprovalEmail(buhMapping.buhEmail, "BUH_APPROVAL", {...request, id: id});
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME).getRange(id, 7).setValue("Pending BUH Approval");
  }
}

function sendApprovalEmail(toEmail, type, request) {
  const webAppUrl = ScriptApp.getService().getUrl();
  const stepLabel = type === "BUH_APPROVAL" ? "BUH" : "CFO";
  const approveUrl = \`\${webAppUrl}?action=approve&step=\${stepLabel}&id=\${request.id}\`;
  const rejectUrl = \`\${webAppUrl}?action=disapprove&step=\${stepLabel}&id=\${request.id}\`;

  const template = HtmlService.createTemplateFromFile('EmailTemplate');
  template.request = request;
  template.approveUrl = approveUrl;
  template.rejectUrl = rejectUrl;
  template.type = type;
  template.company = CONFIG.COMPANY_NAME;
  
  MailApp.sendEmail({
    to: toEmail,
    subject: \`[APPROVAL] Laptop Request - \${request.name}\`,
    htmlBody: template.evaluate().getContent()
  });
}

function sendFinalApproval(request) {
  MailApp.sendEmail(CONFIG.IT_EMAIL, \`[ACTION] Deploy Laptop - \${request.name}\`, \`Approved. Start deployment.\`);
}

function sendRejectionNotice(request, step) {
  MailApp.sendEmail(CONFIG.HR_EMAIL, \`[REJECTED] Laptop Request - \${request.name}\`, \`Rejected at \${step}.\`);
}
`;
};

export const generateHTMLEmail = (config: WorkflowConfig) => {
  return `<!DOCTYPE html>
<html>
  <head>
    <base target="_top">
    <style>
      .container { font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
      .header { background: #4f46e5; color: white; padding: 24px; text-align: center; }
      .content { padding: 32px; color: #1e293b; line-height: 1.5; }
      .field { margin-bottom: 16px; border-bottom: 1px solid #f1f5f9; padding-bottom: 8px; }
      .label { font-weight: bold; color: #64748b; font-size: 11px; text-transform: uppercase; }
      .value { font-size: 15px; margin-top: 4px; color: #334155; }
      .actions { margin-top: 32px; text-align: center; }
      .btn { text-decoration: none; padding: 14px 28px; border-radius: 6px; font-weight: bold; display: inline-block; margin: 0 10px; }
      .approve { background-color: #10b981; color: white; }
      .reject { background-color: #ef4444; color: white; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header"><h2>${config.companyName}</h2></div>
      <div class="content">
        <p>New laptop request for your approval:</p>
        <div class="field"><div class="label">Employee</div><div class="value"><?= request.name ?></div></div>
        <div class="field"><div class="label">Department</div><div class="value"><?= request.department ?></div></div>
        <div class="actions">
          <a href="<?= approveUrl ?>" class="btn approve">Approve</a>
          <a href="<?= rejectUrl ?>" class="btn reject">Disapprove</a>
        </div>
      </div>
    </div>
  </body>
</html>
`;
};
