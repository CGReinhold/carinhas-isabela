const { GoogleSpreadsheet } = require('google-spreadsheet')
const { google_json, sheet_id_interactive } = process.env
	
const handler = async (event) => {
  try {
    const doc = new GoogleSpreadsheet(sheet_id_interactive)
    await doc.useServiceAccountAuth(JSON.parse(google_json))
    await doc.loadInfo()
    const sheet = doc.sheetsByIndex[0]
      
    const obj = {
      identify: JSON.stringify(event.body.id),
      data: JSON.stringify(event.body.json),
    };
      
    await sheet.addRow(obj)
		
    return {
      statusCode: 200,
      body: JSON.stringify({ message: `Success!`, data: obj })
    }
  } catch (error) {
    return { statusCode: 500, body: error.toString() }
  }
}

module.exports = { handler }
