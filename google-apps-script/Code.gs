/**
 * Yawmi Shoes — Google Apps Script Backend (Products + Orders)
 *
 * 1. يقرأ المنتجات من ورقة "Products" عبر doGet
 * 2. يحفظ الطلبات في ورقة "Orders" عبر doPost مع الحفاظ على الصفر البادئ في رقم الهاتف
 * 3. ينشئ الأوراق والأعمدة تلقائياً عند أول تشغيل
 */

const PRODUCTS_SHEET_NAME = 'Products';
const ORDERS_SHEET_NAME = 'Orders';

const PRODUCT_HEADERS = [
  'id',
  'name',
  'price',
  'old_price',
  'category',
  'sizes',
  'colors',
  'image',
  'images',
  'description',
  'badge',
  'fit_note',
  'active',
];

const ORDER_HEADERS = [
  'order_id',
  'created_at',
  'customer_name',
  'phone',
  'wilaya',
  'commune',
  'delivery_type',
  'items_summary',
  'total_items',
  'subtotal_da',
  'delivery_fee_da',
  'total_da',
  'notes',
  'status',
];

function getOrCreateSheet(spreadsheet, name, headers) {
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonOutput(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = (e && e.parameter && e.parameter.sheet) || PRODUCTS_SHEET_NAME;
    const sheet = getOrCreateSheet(ss, sheetName, PRODUCT_HEADERS);
    getOrCreateSheet(ss, ORDERS_SHEET_NAME, ORDER_HEADERS);

    const lastRow = sheet.getLastRow();
    const lastCol = sheet.getLastColumn();
    if (lastRow <= 1 || lastCol === 0) {
      return jsonOutput({ status: 'success', products: [] });
    }

    const values = sheet.getRange(1, 1, lastRow, lastCol).getValues();
    const headers = values[0].map(function (h) {
      return String(h).trim().toLowerCase();
    });

    const products = [];
    for (var r = 1; r < values.length; r++) {
      var row = values[r];
      var obj = {};
      var hasContent = false;
      for (var c = 0; c < headers.length; c++) {
        var key = headers[c];
        if (!key) continue;
        var cellValue = row[c];
        if (cellValue !== '' && cellValue !== null && cellValue !== undefined) {
          hasContent = true;
        }
        obj[key] = cellValue;
      }
      if (hasContent && obj.name) {
        products.push(obj);
      }
    }

    return jsonOutput({ status: 'success', products: products });
  } catch (err) {
    return jsonOutput({ status: 'error', message: String(err), products: [] });
  }
}

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const rawBody = (e && e.postData && e.postData.contents) || '{}';
    const data = JSON.parse(rawBody);

    const sheetName = data.sheet || ORDERS_SHEET_NAME;
    const sheet = getOrCreateSheet(ss, sheetName, ORDER_HEADERS);

    // Ensure phone column keeps leading zero by forcing text format and prefixing ' if needed
    var rawPhone = String(data.phone_raw || data.phone || '').replace(/^'+/, '').trim();
    var phoneAsText = rawPhone ? "'" + rawPhone : '';

    var nextRow = sheet.getLastRow() + 1;
    var rowValues = [
      data.order_id || '',
      data.created_at || new Date().toISOString(),
      data.customer_name || '',
      phoneAsText,
      data.wilaya || '',
      data.commune || '',
      data.delivery_type || '',
      data.items_summary || '',
      Number(data.total_items || 0),
      Number(data.subtotal_da || 0),
      Number(data.delivery_fee_da || 0),
      Number(data.total_da || 0),
      data.notes || '',
      data.status || 'طلب جديد',
    ];

    sheet.getRange(nextRow, 4).setNumberFormat('@');
    sheet.getRange(nextRow, 1, 1, rowValues.length).setValues([rowValues]);

    return jsonOutput({
      status: 'success',
      order_id: data.order_id || '',
    });
  } catch (err) {
    return jsonOutput({ status: 'error', message: String(err) });
  }
}
